import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Migration "migration";
import Char "mo:core/Char";
import MixinStorage "blob-storage/Mixin";

// Add migration with-clause for seamless upgrades and corrections
(with migration = Migration.run)
actor {
  type Product = {
    id : Nat;
    name : Text;
    modelNumber : Text;
    category : Text;
    brand : Text;
    price : Float;
    originalPrice : Float;
    discount : Float;
    description : Text;
    specifications : Text;
    imageUrl : Text;
    inStock : Bool;
    offerBadge : ?Text;
    subBadges : [Text];
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type ContactForm = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  let productStore = Map.empty<Nat, Product>();
  var nextProductId = 0;

  let cartStore = Map.empty<Principal, List.List<CartItem>>();
  let contactStore = List.empty<ContactForm>();

  include MixinStorage();

  public shared ({ caller }) func clearProducts() : async () {
    productStore.clear();
    nextProductId := 0;
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    let productWithId : Product = { product with id = nextProductId };
    productStore.add(
      nextProductId,
      productWithId,
    );
    nextProductId += 1;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (productStore.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func listProducts(
    category : ?Text,
    brand : ?Text,
    minPrice : ?Float,
    maxPrice : ?Float,
  ) : async [Product] {
    productStore.entries().map(func((_, product)) { product }).toArray().filter(
      func(product) {
        let categoryMatch = switch (category) {
          case (null) { true };
          case (?cat) {
            if (Text.equal(product.category, cat)) {
              true;
            } else {
              let tokens = product.category.tokens(#char ' ');
              tokens.any(
                func(word) {
                  Text.equal(word, cat);
                }
              );
            };
          };
        };

        let brandMatch = switch (brand) {
          case (null) { true };
          case (?br) { product.brand.contains(#text br) };
        };

        let minP = switch (minPrice) {
          case (null) { 0.0 };
          case (?min) { min };
        };

        let maxP = switch (maxPrice) {
          case (null) { 999999.0 };
          case (?max) { max };
        };

        let priceMatch = product.price >= minP and product.price <= maxP;
        categoryMatch and brandMatch and priceMatch;
      }
    );
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    switch (productStore.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (not product.inStock) { Runtime.trap("Product not in stock") };

        let cartList = switch (cartStore.get(caller)) {
          case (null) { List.empty<CartItem>() };
          case (?existing) { existing };
        };

        cartList.add({ productId; quantity });
        cartStore.add(caller, cartList);
      };
    };
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    switch (cartStore.get(caller)) {
      case (null) { [] };
      case (?cartList) { cartList.toArray() };
    };
  };

  public shared ({ caller }) func submitContactForm(form : ContactForm) : async () {
    contactStore.add(form);
    ();
  };

  public query ({ caller }) func getAllContacts() : async [ContactForm] {
    contactStore.toArray();
  };
};
