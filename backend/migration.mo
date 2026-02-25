import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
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

  // Original product type.
  type OldProduct = {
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

  // Original actor type
  type OldActor = {
    productStore : Map.Map<Nat, OldProduct>;
    nextProductId : Nat;
    cartStore : Map.Map<Principal, List.List<CartItem>>;
    contactStore : List.List<ContactForm>;
  };

  // New extended product type.
  type NewProduct = {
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

  // New actor type
  type NewActor = {
    productStore : Map.Map<Nat, NewProduct>;
    nextProductId : Nat;
    cartStore : Map.Map<Principal, List.List<CartItem>>;
    contactStore : List.List<ContactForm>;
  };

  // Migration function called by the main actor via the with-clause
  public func run(old : OldActor) : NewActor {
    // Start with a copy of the old productStore
    let newProductStore = old.productStore.clone();

    // New products to add, assign ids based on current nextProductId
    let product1Id = old.nextProductId;
    let product2Id = product1Id + 1;

    // Create new products
    let product1 : NewProduct = {
      id = product1Id;
      name = "Electric Coffee Beater / Milk Frother";
      modelNumber = "philips-171";
      category = "Kitchen Appliances";
      brand = "Philips, Geepas, Braun";
      price = 99.0;
      originalPrice = 129.0;
      discount = 23.0; // (129 - 99) / 129 * 100
      description = "Electric coffee beater and milk frother, ideal for coffee lovers. Perfect for home use, makes a great gift, and offers high profit margins for retailers. Ramadan 2026 special offer with free delivery.";
      specifications = "Electric powered, easy to clean, compatible with various cup sizes, lightweight design";
      imageUrl = "https://happyli.websi.ai/imgs/products/ramadan-coffee-beater-001.jpeg";
      inStock = true;
      offerBadge = ?"Ramadan 2026 Offer";
      subBadges = ["Free Delivery", "Promo"];
    };

    let product2 : NewProduct = {
      id = product2Id;
      name = "Electric Coffee / Kehwa Warmer Mug";
      modelNumber = "philips-203";
      category = "Kitchen Appliances";
      brand = "Philips, Generic Smart Mug";
      price = 149.0;
      originalPrice = 199.0;
      discount = 25.0; // (199 - 149) / 199 * 100
      description = "Electric mug keeps kehwa and coffee warm for hours. Perfect for office workers, popular gift item, and trending product. Ramadan 2026 special offer with free delivery.";
      specifications = "Electric heating base, spill-resistant lid, temperature control, portable design";
      imageUrl = "https://happyli.websi.ai/imgs/products/ramadan-warmer-mug-002.jpeg";
      inStock = true;
      offerBadge = ?"Ramadan 2026 Offer";
      subBadges = ["Free Delivery", "Promo"];
    };

    // Add new products to the store
    newProductStore.add(product1Id, product1);
    newProductStore.add(product2Id, product2);

    {
      productStore = newProductStore;
      nextProductId = product2Id + 1; // Update nextProductId to be unique
      cartStore = old.cartStore;
      contactStore = old.contactStore;
    };
  };
};
