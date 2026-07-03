import { Product, Order, Customer, Coupon, UserProfile } from './types';

export const CATEGORIES = [
  {
    name: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMP1KsHERXO_H5DX3wU7T56XH2pJ9JFoK-05TIGFS7g24Dtk8aT3F0_HofloWq0R-18pyw8CxwOuUlT_p7RZbTjsEIum-ON23G4nYMuPGeIknfSG9rm_Y-jRiitmu5cx89EiBrQ1FeOLfdWyYf88s0EBrqt52lkWQHs7vJc1NRio1WCSIzBM880o6zgBpw0jnYhWKvlik1jQyYwkSBjvD2I2tA42R_HxBEvPbH2E39JCp_m1Bgmews'
  },
  {
    name: 'Vegetables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgOW0_6E9UcKW55cJF1FwBNYcmWF1jhUuJskB-NxQoP_lNux6e2Jo05yEaSYOKWHGYGi8otm_8hEZs0BoMB1GSxeHayNtyaz8L8i6lTcvuc_sW9r5GIcS9B2-efoBbPSpep3rONLs_kfwCK20eq8bToDY-tAioiNtHsGji3IA5lobD0AcY_ldtBWBOXu6vemtkZ0NrPuSSW_BRqtLECKqrMfXKnSwwIg9PpundLtmflPisDz9xRHkE'
  },
  {
    name: 'Dairy',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhJ5K2NS5NRis6xzkDq_W63FEEDhJJefg8NM6i1ZPvwIqZj1i1r7bboBroSzRxt6kH1e2ziQtp7nQHhM-F1GX0qFRgeKdx9O30DR7y-zXaQfCeaXBSnecLmkzhgp7_UVJ6steG7C-q8x1bN1WPgWz7bfIM0BUIvTeU_46WtO2LL6Id8BfHgXqb-yjwVn2LAMk1Hee2SLVCuYs3KU1lZFe8tESXxEuqBM5DRQORwpZtuXimdYGmP4Zg'
  },
  {
    name: 'Bakery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDTn68Xcvyq-SxZr-5sNTD2RTRoVQ2XtKoVBrgtsDvjzWPcd9DqnkaaET2Rk8fbbMZ__jVBmbHBpFjB5tmbTp1YcWkZGeO8lK0vqoFJo9XFnmA26TQ9lePZB4aMVAZHRqaXu8zYLCzrSa7HvDkTbLtVlSf0cJuPwR_WoZqxZ_EbP4uHkLWEkBuE5QqO5AzqQf7OnpLGmojdSGjcapkM8gj9iMzLXigw3ZQCWgt1kFD5o949GLBjFzm'
  },
  {
    name: 'Meat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvZJJDDFxE40mKlZHrSu8s7kTpgXsisdLLD-QR1HRtpNtTnD_wXyvqguEsDE60RVlCl2oodI_8ngU5txiC8Q73n--RavFRfdn57pTowKB2mpZZLuMZjuZqOKiCy9mFzBOcsbfv1IKhIMgyxDK0Pql_beAs0V6kjH_yDOlLzzIifPOYDyXGDkKpDBH4SP0fHmmSWGczQtXY1Z666FE3LnezH5kfAfXo814N0nvHKRvKViXRGmOAY2Lc'
  },
  {
    name: 'Snacks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwanLrtiizcnNUHb8R1TCxwPD-QFMiWydyuAVFhjC75O86udC1azDUpMxTGLi8Ee0VqdunEZfmp4cCWRzPDVHNbFtI2g7jVmwXG-repw2SZKnOvX1T-Tt-i6wuGoqKwwxpTdVPeGBfg2PndjIm_Brnip872EG-w_RxjyWBLadPuBzxGOj5nIR8XRwcInUiHJqKk0WMNgEF8RV7PuNO_qkg_ULzneTDbQdH26N6sxz-LuXuCXqKsq2q'
  }
];

// Helper to expand a shorter image hash to a full, rich Unsplash format
const getUnsplashUrl = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

// Shorthand dense representation of products to save tokens
interface ShortProduct {
  id: string;
  name: string;
  cat: 'Fruits' | 'Vegetables' | 'Dairy' | 'Bakery' | 'Meat' | 'Snacks';
  price: number;
  unit: string;
  weight: string;
  imgHash: string;
  badge?: 'New' | 'Best Seller' | 'Organic' | 'Freshly Baked';
  rating: number;
  revs: number;
}

const SEED_DATA: ShortProduct[] = [
  // --- FRUITS (17 Items) ---
  { id: 'p-banana', name: 'Organic Bananas (Bunch)', cat: 'Fruits', price: 80, unit: 'Bunch', weight: '2.5 lbs', imgHash: 'photo-1571771894821-ce9b6c11b08e', badge: 'Organic', rating: 4.8, revs: 124 },
  { id: 'p-avocado', name: 'Organic Hass Avocados', cat: 'Fruits', price: 415, unit: 'Pack (2pcs)', weight: '1.2 lbs', imgHash: 'photo-1523049673857-eb18f1d7b578', badge: 'Organic', rating: 4.9, revs: 88 },
  { id: 'p-apple-red', name: 'Honeycrisp Apples (1kg)', cat: 'Fruits', price: 240, unit: 'Pack', weight: '2.2 lbs', imgHash: 'photo-1560806887-1e4cd0b6cbd6', badge: 'Best Seller', rating: 4.7, revs: 142 },
  { id: 'p-mango', name: 'Sweet Alphonso Mangoes', cat: 'Fruits', price: 590, unit: 'Box (6pcs)', weight: '3.0 lbs', imgHash: 'photo-1553279768-865429fa0078', badge: 'New', rating: 5.0, revs: 64 },
  { id: 'p-orange', name: 'Valencia Oranges (1kg)', cat: 'Fruits', price: 180, unit: 'Pack', weight: '2.2 lbs', imgHash: 'photo-1611080626919-7cf5a9dbab5b', rating: 4.6, revs: 74 },
  { id: 'p-blueberry', name: 'Fresh Blueberries (125g)', cat: 'Fruits', price: 290, unit: 'Box', weight: '0.3 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', badge: 'Organic', rating: 4.8, revs: 115 },
  { id: 'p-strawberry', name: 'Organic Strawberries', cat: 'Fruits', price: 220, unit: 'Pack (250g)', weight: '0.6 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', badge: 'Organic', rating: 4.9, revs: 153 },
  { id: 'p-grapes-red', name: 'Premium Red Grapes', cat: 'Fruits', price: 160, unit: 'Pack (500g)', weight: '1.1 lbs', imgHash: 'photo-1537640538966-79f369143f8f', rating: 4.5, revs: 92 },
  { id: 'p-kiwi', name: 'Fresh Kiwi Fruit (3pcs)', cat: 'Fruits', price: 110, unit: 'Pack', weight: '0.7 lbs', imgHash: 'photo-1585052201332-b8c0ce30972f', rating: 4.7, revs: 41 },
  { id: 'p-pomegranate', name: 'Organic Pomegranate (2pcs)', cat: 'Fruits', price: 195, unit: 'Pack', weight: '1.4 lbs', imgHash: 'photo-1581043960055-6b5cfcb0e3d1', badge: 'Organic', rating: 4.8, revs: 58 },
  { id: 'p-pineapple', name: 'Sweet Gold Pineapple', cat: 'Fruits', price: 120, unit: 'Single', weight: '2.8 lbs', imgHash: 'photo-1550258987-190a2d41a8ba', rating: 4.6, revs: 83 },
  { id: 'p-papaya', name: 'Sun-Ripened Papaya', cat: 'Fruits', price: 90, unit: 'Single', weight: '2.0 lbs', imgHash: 'photo-1517282001459-f98d2b72fe53', rating: 4.4, revs: 49 },
  { id: 'p-watermelon', name: 'Fresh Sweet Watermelon', cat: 'Fruits', price: 150, unit: 'Single', weight: '7.5 lbs', imgHash: 'photo-1587049352846-4a222e784d38', rating: 4.8, revs: 139 },
  { id: 'p-pear', name: 'Organic Anjou Pears (500g)', cat: 'Fruits', price: 130, unit: 'Pack', weight: '1.1 lbs', imgHash: 'photo-1514756331096-242fdeb70d4a', badge: 'Organic', rating: 4.6, revs: 37 },
  { id: 'p-apple-green', name: 'Crisp Green Apples (1kg)', cat: 'Fruits', price: 260, unit: 'Pack', weight: '2.2 lbs', imgHash: 'photo-1619546813926-a78fa6372cd2', rating: 4.7, revs: 66 },
  { id: 'p-guava', name: 'Organic Pink Guava (500g)', cat: 'Fruits', price: 100, unit: 'Pack', weight: '1.1 lbs', imgHash: 'photo-1534080391095-71b14546872a', badge: 'Organic', rating: 4.5, revs: 30 },
  { id: 'p-peach', name: 'Sweet Organic Peaches', cat: 'Fruits', price: 280, unit: 'Pack (4pcs)', weight: '1.0 lbs', imgHash: 'photo-1595124256363-18455cd6a7b8', badge: 'Organic', rating: 4.8, revs: 52 },

  // --- VEGETABLES (17 Items) ---
  { id: 'p-spinach', name: 'Fresh Baby Spinach (250g)', cat: 'Vegetables', price: 60, unit: 'Pack', weight: '0.55 lbs', imgHash: 'photo-1576045057995-568f588f82fb', badge: 'Best Seller', rating: 4.7, revs: 210 },
  { id: 'p-pepper-red', name: 'Organic Red Bell Pepper', cat: 'Vegetables', price: 209, unit: 'Piece', weight: '0.5 lbs', imgHash: 'photo-1563513307167-159858525b6a', badge: 'Organic', rating: 4.7, revs: 94 },
  { id: 'p-pepper-green', name: 'Crispy Green Pepper', cat: 'Vegetables', price: 165, unit: 'Piece', weight: '0.5 lbs', imgHash: 'photo-1601648764658-cf37e8c89b70', rating: 4.5, revs: 42 },
  { id: 'p-tomato', name: 'Vine Cherry Tomatoes (250g)', cat: 'Vegetables', price: 290, unit: 'Pack', weight: '0.55 lbs', imgHash: 'photo-1546470427-0d4db154ceb7', badge: 'Organic', rating: 4.9, revs: 156 },
  { id: 'p-kale', name: 'Fresh Curly Kale (200g)', cat: 'Vegetables', price: 250, unit: 'Pack', weight: '0.45 lbs', imgHash: 'photo-1628773822503-930a84094cfd', badge: 'New', rating: 4.6, revs: 68 },
  { id: 'p-broccoli', name: 'Organic Broccoli Crown', cat: 'Vegetables', price: 140, unit: 'Piece', weight: '0.9 lbs', imgHash: 'photo-1584269600464-37b1b58a9fe7', badge: 'Organic', rating: 4.8, revs: 129 },
  { id: 'p-cauliflower', name: 'Farm Fresh Cauliflower', cat: 'Vegetables', price: 75, unit: 'Piece', weight: '1.5 lbs', imgHash: 'photo-1568584711075-3d021a7c3ca3', rating: 4.5, revs: 83 },
  { id: 'p-carrots', name: 'Sweet Carrots (500g)', cat: 'Vegetables', price: 85, unit: 'Pack', weight: '1.1 lbs', imgHash: 'photo-1598170845058-32b996a6bd11', badge: 'Organic', rating: 4.7, revs: 161 },
  { id: 'p-cucumber', name: 'English Cucumber (500g)', cat: 'Vegetables', price: 90, unit: 'Pack', weight: '1.1 lbs', imgHash: 'photo-1449339044510-721b8294b2f1', rating: 4.4, revs: 95 },
  { id: 'p-onion-red', name: 'Organic Red Onions (1kg)', cat: 'Vegetables', price: 65, unit: 'Pack', weight: '2.2 lbs', imgHash: 'photo-1508747703725-719777637510', rating: 4.6, revs: 182 },
  { id: 'p-potato', name: 'Yukon Gold Potatoes (1kg)', cat: 'Vegetables', price: 70, unit: 'Pack', weight: '2.2 lbs', imgHash: 'photo-1518977676601-b53f82aba655', rating: 4.7, revs: 215 },
  { id: 'p-garlic', name: 'Fresh Garlic Bulbs (250g)', cat: 'Vegetables', price: 120, unit: 'Pack', weight: '0.55 lbs', imgHash: 'photo-1540148426945-6cf22a6b2383', rating: 4.8, revs: 104 },
  { id: 'p-ginger', name: 'Zesty Ginger Root (250g)', cat: 'Vegetables', price: 95, unit: 'Pack', weight: '0.55 lbs', imgHash: 'photo-1599940824399-b87987ceb72a', rating: 4.6, revs: 73 },
  { id: 'p-corn', name: 'Sweet Corn Cobs (2pcs)', cat: 'Vegetables', price: 80, unit: 'Pack', weight: '1.0 lbs', imgHash: 'photo-1551754655-cd27e38d2076', rating: 4.7, revs: 59 },
  { id: 'p-mushrooms', name: 'Button Mushrooms (200g)', cat: 'Vegetables', price: 90, unit: 'Pack', weight: '0.45 lbs', imgHash: 'photo-1534422298391-e4f8c172dddb', rating: 4.6, revs: 112 },
  { id: 'p-asparagus', name: 'Organic Asparagus Bunch', cat: 'Vegetables', price: 240, unit: 'Bunch', weight: '0.8 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', badge: 'Organic', rating: 4.8, revs: 47 },
  { id: 'p-lemon', name: 'Fresh Organic Lemons', cat: 'Vegetables', price: 60, unit: 'Pack (6pcs)', weight: '1.0 lbs', imgHash: 'photo-1590502593747-42a996133562', badge: 'Organic', rating: 4.7, revs: 89 },

  // --- DAIRY (16 Items) ---
  { id: 'p-milk-whole', name: 'Premium Whole Milk (1L)', cat: 'Dairy', price: 95, unit: 'Bottle', weight: '2.2 lbs', imgHash: 'photo-1550583724-b2692b85b150', badge: 'New', rating: 4.9, revs: 85 },
  { id: 'p-yogurt', name: 'Organic Greek Yogurt', cat: 'Dairy', price: 180, unit: 'Tub (500g)', weight: '1.1 lbs', imgHash: 'photo-1488477181946-6428a0291777', badge: 'Best Seller', rating: 4.8, revs: 144 },
  { id: 'p-butter', name: 'Grass-Fed Salted Butter', cat: 'Dairy', price: 125, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1589985270826-4b7bb135bc9d', rating: 4.9, revs: 110 },
  { id: 'p-paneer', name: 'Fresh Cottage Paneer (200g)', cat: 'Dairy', price: 110, unit: 'Pack', weight: '0.45 lbs', imgHash: 'photo-1601050690597-df056fb4ce78', badge: 'Organic', rating: 4.8, revs: 198 },
  { id: 'p-cheddar', name: 'Aged Cheddar Cheese Slices', cat: 'Dairy', price: 240, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1618265341355-d0e2d1fdf26b', rating: 4.7, revs: 65 },
  { id: 'p-mozzarella', name: 'Fresh Mozzarella Ball', cat: 'Dairy', price: 260, unit: 'Cup (200g)', weight: '0.45 lbs', imgHash: 'photo-1559561853-08026ff104b3', rating: 4.8, revs: 72 },
  { id: 'p-eggs', name: 'Free Range Brown Eggs', cat: 'Dairy', price: 180, unit: 'Carton (12pcs)', weight: '1.5 lbs', imgHash: 'photo-1516448620398-c5f44bf9f441', badge: 'Best Seller', rating: 4.9, revs: 231 },
  { id: 'p-cream', name: 'Fresh Whipping Cream', cat: 'Dairy', price: 140, unit: 'Carton (250ml)', weight: '0.55 lbs', imgHash: 'photo-1553909489-cd47e0907980', rating: 4.7, revs: 53 },
  { id: 'p-buttermilk', name: 'Probiotic Buttermilk', cat: 'Dairy', price: 40, unit: 'Packet (200ml)', weight: '0.45 lbs', imgHash: 'photo-1528750997573-59b89d56f4f7', rating: 4.6, revs: 39 },
  { id: 'p-ghee', name: 'Pure Desi Cow Ghee', cat: 'Dairy', price: 450, unit: 'Jar (500ml)', weight: '1.1 lbs', imgHash: 'photo-1589985270826-4b7bb135bc9d', badge: 'Organic', rating: 4.9, revs: 162 },
  { id: 'p-milk-almond', name: 'Unsweetened Almond Milk', cat: 'Dairy', price: 290, unit: 'Carton (1L)', weight: '2.2 lbs', imgHash: 'photo-1568651341775-6842cbfb2ea4', rating: 4.5, revs: 81 },
  { id: 'p-milk-oat', name: 'Barista Edition Oat Milk', cat: 'Dairy', price: 320, unit: 'Carton (1L)', weight: '2.2 lbs', imgHash: 'photo-1550583724-b2692b85b150', rating: 4.8, revs: 94 },
  { id: 'p-sour-cream', name: 'Premium Sour Cream', cat: 'Dairy', price: 130, unit: 'Tub (200g)', weight: '0.45 lbs', imgHash: 'photo-1488477181946-6428a0291777', rating: 4.6, revs: 41 },
  { id: 'p-parmesan', name: 'Aged Parmesan Cheese Block', cat: 'Dairy', price: 380, unit: 'Piece (150g)', weight: '0.33 lbs', imgHash: 'photo-1608686207856-001b95cf60ca', rating: 4.9, revs: 86 },
  { id: 'p-mascarpone', name: 'Premium Mascarpone Cheese', cat: 'Dairy', price: 390, unit: 'Tub (250g)', weight: '0.55 lbs', imgHash: 'photo-1488477181946-6428a0291777', rating: 4.8, revs: 28 },
  { id: 'p-feta', name: 'Artisanal Greek Feta Block', cat: 'Dairy', price: 270, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1608686207856-001b95cf60ca', rating: 4.7, revs: 50 },

  // --- BAKERY (15 Items) ---
  { id: 'p-sourdough', name: 'Classic Sourdough Loaf', cat: 'Bakery', price: 250, unit: 'Loaf', weight: '1.2 lbs', imgHash: 'photo-1549931319-a545dcf3bc73', badge: 'Best Seller', rating: 5.0, revs: 340 },
  { id: 'p-multigrain', name: 'Artisanal Multigrain Bread', cat: 'Bakery', price: 120, unit: 'Loaf', weight: '1.1 lbs', imgHash: 'photo-1509440159596-0249088772ff', badge: 'Freshly Baked', rating: 4.8, revs: 118 },
  { id: 'p-croissant', name: 'Butter Croissants (2pcs)', cat: 'Bakery', price: 160, unit: 'Pack', weight: '0.3 lbs', imgHash: 'photo-1555507036-ab1f4038808a', badge: 'Freshly Baked', rating: 4.9, revs: 145 },
  { id: 'p-tortillas', name: 'Organic Whole Wheat Tortillas', cat: 'Bakery', price: 140, unit: 'Pack (6pcs)', weight: '0.7 lbs', imgHash: 'photo-1565557623262-b51c2513a641', rating: 4.6, revs: 62 },
  { id: 'p-brownie', name: 'Double Chocolate Brownies', cat: 'Bakery', price: 180, unit: 'Pack (2pcs)', weight: '0.4 lbs', imgHash: 'photo-1606313564200-e75d5e30476c', rating: 4.8, revs: 137 },
  { id: 'p-muffin', name: 'Fresh Blueberry Muffins', cat: 'Bakery', price: 95, unit: 'Pack (2pcs)', weight: '0.4 lbs', imgHash: 'photo-1607958996333-41aef7caefaa', rating: 4.7, revs: 91 },
  { id: 'p-baguette', name: 'Artisanal French Baguette', cat: 'Bakery', price: 110, unit: 'Loaf', weight: '0.8 lbs', imgHash: 'photo-1509440159596-0249088772ff', badge: 'Freshly Baked', rating: 4.8, revs: 79 },
  { id: 'p-cinnamon', name: 'Glazed Cinnamon Roll', cat: 'Bakery', price: 90, unit: 'Piece', weight: '0.3 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.6, revs: 84 },
  { id: 'p-oatbread', name: 'Gluten-Free Oats Bread', cat: 'Bakery', price: 180, unit: 'Loaf', weight: '1.1 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.5, revs: 43 },
  { id: 'p-focaccia', name: 'Garlic & Herb Focaccia', cat: 'Bakery', price: 190, unit: 'Piece', weight: '0.8 lbs', imgHash: 'photo-1549931319-a545dcf3bc73', rating: 4.8, revs: 61 },
  { id: 'p-buns', name: 'Organic Brioche Buns', cat: 'Bakery', price: 120, unit: 'Pack (4pcs)', weight: '0.6 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.7, revs: 56 },
  { id: 'p-pita', name: 'Premium Greek Pita Bread', cat: 'Bakery', price: 130, unit: 'Pack (5pcs)', weight: '0.7 lbs', imgHash: 'photo-1565557623262-b51c2513a641', rating: 4.6, revs: 32 },
  { id: 'p-bananacake', name: 'Organic Banana Walnut Cake', cat: 'Bakery', price: 210, unit: 'Loaf (250g)', weight: '0.6 lbs', imgHash: 'photo-1607958996333-41aef7caefaa', rating: 4.9, revs: 104 },
  { id: 'p-biscotti', name: 'Almond Biscotti Cookies', cat: 'Bakery', price: 220, unit: 'Box (150g)', weight: '0.4 lbs', imgHash: 'photo-1555507036-ab1f4038808a', rating: 4.7, revs: 38 },
  { id: 'p-cupcake', name: 'Velvety Red Cupcakes', cat: 'Bakery', price: 150, unit: 'Pack (2pcs)', weight: '0.4 lbs', imgHash: 'photo-1606313564200-e75d5e30476c', rating: 4.8, revs: 49 },

  // --- MEAT (18 Items) ---
  { id: 'p-chicken-breast', name: 'Organic Chicken Breast', cat: 'Meat', price: 320, unit: 'Pack (500g)', weight: '1.1 lbs', imgHash: 'photo-1604503468506-a8da13d82791', badge: 'Organic', rating: 4.8, revs: 185 },
  { id: 'p-ribeye', name: 'Grass-Fed Ribeye Beef Steak', cat: 'Meat', price: 850, unit: 'Piece (300g)', weight: '0.66 lbs', imgHash: 'photo-1544025162-d76694265947', badge: 'Best Seller', rating: 4.9, revs: 142 },
  { id: 'p-ground-beef', name: 'Premium Lean Ground Beef', cat: 'Meat', price: 690, unit: 'Pack (500g)', weight: '1.1 lbs', imgHash: 'photo-1588168333986-5078647a52d8', rating: 4.7, revs: 120 },
  { id: 'p-lamb-chops', name: 'Organic New Zealand Lamb Chops', cat: 'Meat', price: 980, unit: 'Pack (400g)', weight: '0.9 lbs', imgHash: 'photo-1544025162-d76694265947', rating: 4.9, revs: 74 },
  { id: 'p-salmon', name: 'Fresh Norwegian Salmon Fillet', cat: 'Meat', price: 1250, unit: 'Piece (250g)', weight: '0.55 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', badge: 'Best Seller', rating: 4.9, revs: 215 },
  { id: 'p-bacon', name: 'Hickory Smoked Pork Bacon', cat: 'Meat', price: 420, unit: 'Pack (250g)', weight: '0.55 lbs', imgHash: 'photo-1608248597279-f99d160bfcbc', rating: 4.8, revs: 164 },
  { id: 'p-pork-tender', name: 'Organic Pork Tenderloin', cat: 'Meat', price: 550, unit: 'Piece (500g)', weight: '1.1 lbs', imgHash: 'photo-1544025162-d76694265947', rating: 4.6, revs: 58 },
  { id: 'p-prawns', name: 'Fresh Jumbo Tiger Prawns', cat: 'Meat', price: 490, unit: 'Pack (250g)', weight: '0.55 lbs', imgHash: 'photo-1553618551-fba689030290', badge: 'New', rating: 4.7, revs: 96 },
  { id: 'p-chicken-thighs', name: 'Free-Range Chicken Thighs', cat: 'Meat', price: 290, unit: 'Pack (500g)', weight: '1.1 lbs', imgHash: 'photo-1604503468506-a8da13d82791', rating: 4.8, revs: 113 },
  { id: 'p-lamb-skewers', name: 'Gourmet Lamb Kebab Skewers', cat: 'Meat', price: 580, unit: 'Pack (4pcs)', weight: '1.0 lbs', imgHash: 'photo-1544025162-d76694265947', rating: 4.7, revs: 41 },
  { id: 'p-turkey-breast', name: 'Tender Turkey Breast Fillet', cat: 'Meat', price: 620, unit: 'Pack (400g)', weight: '0.9 lbs', imgHash: 'photo-1604503468506-a8da13d82791', rating: 4.6, revs: 37 },
  { id: 'p-duck-breast', name: 'Premium Duck Breast Fillet', cat: 'Meat', price: 750, unit: 'Piece (250g)', weight: '0.55 lbs', imgHash: 'photo-1544025162-d76694265947', rating: 4.8, revs: 29 },
  { id: 'p-rainbow-trout', name: 'Fresh Caught Rainbow Trout', cat: 'Meat', price: 680, unit: 'Whole Fish (500g)', weight: '1.1 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', rating: 4.7, revs: 48 },
  { id: 'p-turkey-slices', name: 'Smoked Turkey Breast Slices', cat: 'Meat', price: 280, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1608248597279-f99d160bfcbc', rating: 4.6, revs: 61 },
  { id: 'p-chicken-sausage', name: 'Premium Chicken Sausages', cat: 'Meat', price: 240, unit: 'Pack (250g)', weight: '0.55 lbs', imgHash: 'photo-1544025162-d76694265947', rating: 4.5, revs: 73 },
  { id: 'p-pork-salami', name: 'Gourmet Pork Salami Slices', cat: 'Meat', price: 310, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1608248597279-f99d160bfcbc', rating: 4.7, revs: 59 },
  { id: 'p-prosciutto', name: 'Aged Prosciutto Di Parma', cat: 'Meat', price: 480, unit: 'Pack (100g)', weight: '0.22 lbs', imgHash: 'photo-1608248597279-f99d160bfcbc', badge: 'New', rating: 4.9, revs: 82 },
  { id: 'p-tuna-steak', name: 'Fresh Yellowfin Tuna Steak', cat: 'Meat', price: 720, unit: 'Piece (200g)', weight: '0.45 lbs', imgHash: 'photo-1464965911861-746a04b4bca6', rating: 4.8, revs: 51 },

  // --- SNACKS (17 Items) ---
  { id: 'p-cashews', name: 'Gourmet Roasted Cashews', cat: 'Snacks', price: 280, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1509440159596-0249088772ff', badge: 'Best Seller', rating: 4.8, revs: 146 },
  { id: 'p-almonds', name: 'Dry Roasted California Almonds', cat: 'Snacks', price: 260, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.7, revs: 122 },
  { id: 'p-dark-choco', name: 'Organic Dark Chocolate 70%', cat: 'Snacks', price: 195, unit: 'Bar (100g)', weight: '0.22 lbs', imgHash: 'photo-1606313564200-e75d5e30476c', badge: 'Organic', rating: 4.9, revs: 191 },
  { id: 'p-veg-chips', name: 'Crispy Baked Vegetable Chips', cat: 'Snacks', price: 110, unit: 'Bag (100g)', weight: '0.22 lbs', imgHash: 'photo-1566478989037-eec170784d0b', rating: 4.4, revs: 85 },
  { id: 'p-quinoa-puffs', name: 'Quinoa Tomato Herb Puffs', cat: 'Snacks', price: 120, unit: 'Pack (100g)', weight: '0.22 lbs', imgHash: 'photo-1566478989037-eec170784d0b', badge: 'New', rating: 4.5, revs: 67 },
  { id: 'p-pistachios', name: 'Premium Roasted Pistachios', cat: 'Snacks', price: 320, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.8, revs: 115 },
  { id: 'p-apricots', name: 'Organic Dried Apricots', cat: 'Snacks', price: 240, unit: 'Pack (200g)', weight: '0.45 lbs', imgHash: 'photo-1509440159596-0249088772ff', badge: 'Organic', rating: 4.6, revs: 58 },
  { id: 'p-trailmix', name: 'Wholesome Premium Trail Mix', cat: 'Snacks', price: 280, unit: 'Bag (250g)', weight: '0.55 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.7, revs: 104 },
  { id: 'p-pitacrisps', name: 'Baked Sea Salt Pita Crisps', cat: 'Snacks', price: 130, unit: 'Bag (150g)', weight: '0.33 lbs', imgHash: 'photo-1566478989037-eec170784d0b', rating: 4.6, revs: 41 },
  { id: 'p-chia', name: 'Organic Superfood Chia Seeds', cat: 'Snacks', price: 180, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1509440159596-0249088772ff', badge: 'Organic', rating: 4.8, revs: 77 },
  { id: 'p-dates', name: 'Premium Crown Medjool Dates', cat: 'Snacks', price: 350, unit: 'Box (250g)', weight: '0.55 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.9, revs: 128 },
  { id: 'p-pumpkinseeds', name: 'Roasted Salted Pumpkin Seeds', cat: 'Snacks', price: 160, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.7, revs: 69 },
  { id: 'p-peanutbutter', name: 'Creamy Slow-Roasted Peanut Butter', cat: 'Snacks', price: 210, unit: 'Jar (340g)', weight: '0.75 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.8, revs: 153 },
  { id: 'p-flax', name: 'Wholesome Ground Flax Seeds', cat: 'Snacks', price: 140, unit: 'Pack (150g)', weight: '0.33 lbs', imgHash: 'photo-1509440159596-0249088772ff', rating: 4.5, revs: 36 },
  { id: 'p-honey', name: 'Raw Organic Wildflower Honey', cat: 'Snacks', price: 290, unit: 'Jar (250g)', weight: '0.55 lbs', imgHash: 'photo-1587049352846-4a222e784d38', badge: 'Organic', rating: 4.9, revs: 184 },
  { id: 'p-maple', name: 'Organic Canadian Maple Syrup', cat: 'Snacks', price: 490, unit: 'Bottle (250ml)', weight: '0.55 lbs', imgHash: 'photo-1587049352846-4a222e784d38', badge: 'Organic', rating: 4.8, revs: 66 },
  { id: 'p-popcorn', name: 'Sea Salt White Cheddar Popcorn', cat: 'Snacks', price: 95, unit: 'Bag (100g)', weight: '0.22 lbs', imgHash: 'photo-1566478989037-eec170784d0b', rating: 4.6, revs: 82 }
];

// Compile raw shorthand seeds into the full compliant Product objects list
export const PRODUCTS: Product[] = SEED_DATA.map((s, index) => {
  // Generate beautiful customized descriptions based on its category & name
  let desc = `Certified fresh, high-quality, delicious ${s.name.toLowerCase()} sourced from our premium organic growers. Sourced to promote complete health, sustainable farm practices, and delicious culinary preparations.`;
  let ingredients = `100% Organic ${s.name.split(' (')[0].split(' [')[0]}`;
  
  // Custom nutritional profiles by category
  let nutrition = {
    servingSize: s.unit === 'Single' || s.unit === 'Piece' ? `1 unit` : `100g`,
    calories: '65 kcal',
    totalFat: '0.2g',
    saturatedFat: '0.0g',
    monounsaturatedFat: '0.0g',
    cholesterol: '0mg',
    sodium: '2mg',
    totalCarbs: '15g',
    fiber: '2.5g'
  };

  if (s.cat === 'Fruits') {
    desc = `Tender, naturally sweet, and incredibly fresh ${s.name.toLowerCase()}. Sourced from premium global orchards utilizing clean soil methods. Perfect for quick nutritious snacks or breakfasts.`;
    nutrition = {
      servingSize: '100g',
      calories: '52 kcal',
      totalFat: '0.3g',
      saturatedFat: '0.0g',
      monounsaturatedFat: '0.1g',
      cholesterol: '0mg',
      sodium: '1mg',
      totalCarbs: '12g',
      fiber: '2.4g'
    };
  } else if (s.cat === 'Vegetables') {
    desc = `Crunchy, vitamin-packed, and fresh-picked ${s.name.toLowerCase()}. Hand-sorted at dawn and triple-washed to guarantee crisp quality. Great for roasting, fresh salads, and dynamic healthy soups.`;
    nutrition = {
      servingSize: '100g',
      calories: '23 kcal',
      totalFat: '0.1g',
      saturatedFat: '0.0g',
      monounsaturatedFat: '0.0g',
      cholesterol: '0mg',
      sodium: '15mg',
      totalCarbs: '4.5g',
      fiber: '2.2g'
    };
    ingredients = `100% Fresh Farm-Grown ${s.name.split(' (')[0]}`;
  } else if (s.cat === 'Dairy') {
    desc = `Rich, creamy, and highly nutritious ${s.name.toLowerCase()}. Sourced from free-range, grass-fed pasture cows. Packed with bio-available calcium, vitamins, and protein to support absolute energy.`;
    nutrition = {
      servingSize: '100g',
      calories: '180 kcal',
      totalFat: '12g',
      saturatedFat: '7.5g',
      monounsaturatedFat: '3.1g',
      cholesterol: '45mg',
      sodium: '120mg',
      totalCarbs: '4.8g',
      fiber: '0g'
    };
    ingredients = `Pasteurized Milk, Active Live Cultures, Salt (if applicable)`;
  } else if (s.cat === 'Bakery') {
    desc = `Golden, freshly-baked, and beautifully aromatic ${s.name.toLowerCase()}. Hand-kneaded daily using organic unbleached flour, natural stone ovens, and authentic recipes by master baking artisans.`;
    nutrition = {
      servingSize: '1 slice / piece (50g)',
      calories: '140 kcal',
      totalFat: '2.5g',
      saturatedFat: '0.5g',
      monounsaturatedFat: '0.8g',
      cholesterol: '0mg',
      sodium: '210mg',
      totalCarbs: '26g',
      fiber: '2.0g'
    };
    ingredients = `Organic Stoneground Wheat Flour, Fresh Yeast, Spring Water, Malted Barley, Sea Salt`;
  } else if (s.cat === 'Meat') {
    desc = `Premium cut, sustainably raised, and extra juicy ${s.name.toLowerCase()}. Sourced strictly from organic certified animal-friendly free-range pastures. Sliced beautifully and packed in pristine temperature-controlled bays.`;
    nutrition = {
      servingSize: '100g',
      calories: '220 kcal',
      totalFat: '14g',
      saturatedFat: '5.2g',
      monounsaturatedFat: '6.1g',
      cholesterol: '75mg',
      sodium: '65mg',
      totalCarbs: '0g',
      fiber: '0g'
    };
    ingredients = `100% Freshly Sourced Premium ${s.name.split(' (')[0]}`;
  } else if (s.cat === 'Snacks') {
    desc = `Crispy, incredibly tasty, and highly nutritious ${s.name.toLowerCase()}. Crafted with zero preservatives, organic cold-pressed oils, and high-fiber seeds. Ideal for smart workspace snacking and kids.`;
    nutrition = {
      servingSize: '30g',
      calories: '160 kcal',
      totalFat: '9.5g',
      saturatedFat: '1.5g',
      monounsaturatedFat: '4.2g',
      cholesterol: '0mg',
      sodium: '45mg',
      totalCarbs: '14g',
      fiber: '3.2g'
    };
    ingredients = `Organic ${s.name.split(' (')[0]}, Cold-Pressed Sunflower Oil, Organic Sea Salt, Spices`;
  }

  return {
    id: s.id,
    name: s.name,
    category: s.cat,
    price: s.price,
    unit: s.unit,
    approxWeight: s.weight,
    image: getUnsplashUrl(s.imgHash),
    images: [
      getUnsplashUrl(s.imgHash),
      getUnsplashUrl('photo-1542838132-92c53300491e'),
      getUnsplashUrl('photo-1506084868230-bb9d95c24759'),
      getUnsplashUrl('photo-1511690656952-34342bb7c2f2')
    ],
    rating: s.rating,
    reviewsCount: s.revs,
    badge: s.badge,
    description: desc,
    nutrition: nutrition,
    ingredients: ingredients
  };
});

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-9821',
    date: 'Oct 24, 2023 • 10:24 AM',
    customerName: 'Arjun Sharma',
    avatarText: 'AS',
    paymentMethod: 'UPI',
    amount: 1450.00,
    status: 'Processing'
  },
  {
    id: '#ORD-9820',
    date: 'Oct 24, 2023 • 09:50 AM',
    customerName: 'Priya Varma',
    avatarText: 'PV',
    paymentMethod: 'Card',
    amount: 2120.50,
    status: 'Pending'
  },
  {
    id: '#ORD-9819',
    date: 'Oct 23, 2023 • 08:15 PM',
    customerName: 'Rahul Kapoor',
    avatarText: 'RK',
    paymentMethod: 'UPI',
    amount: 850.00,
    status: 'Shipped'
  },
  {
    id: '#ORD-9818',
    date: 'Oct 23, 2023 • 06:42 PM',
    customerName: 'Meera Singh',
    avatarText: 'MS',
    paymentMethod: 'Card',
    amount: 3400.00,
    status: 'Delivered'
  },
  {
    id: '#ORD-9817',
    date: 'Oct 23, 2023 • 04:10 PM',
    customerName: 'David Abraham',
    avatarText: 'DA',
    paymentMethod: 'UPI',
    amount: 120.00,
    status: 'Cancelled'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@gmail.com',
    membership: 'Plus',
    totalSpent: 42850.00,
    joinDate: '12 Oct 2022',
    avatarText: 'AR'
  },
  {
    id: 'cust-2',
    name: 'Priya Sharma',
    email: 'priya.s@outlook.com',
    membership: 'Regular',
    totalSpent: 12400.00,
    joinDate: '05 Jan 2023',
    avatarText: 'PS'
  },
  {
    id: 'cust-3',
    name: 'Ananya Kapoor',
    email: 'ananya.k@icloud.com',
    membership: 'Plus',
    totalSpent: 89210.00,
    joinDate: '22 Nov 2021',
    avatarText: 'AK'
  },
  {
    id: 'cust-4',
    name: 'Rohan Khanna',
    email: 'rohan.khanna@gmail.com',
    membership: 'Regular',
    totalSpent: 3150.00,
    joinDate: '15 Mar 2024',
    avatarText: 'RK'
  },
  {
    id: 'cust-5',
    name: 'Sanya Malhotra',
    email: 'sanya.m@foodmart.in',
    membership: 'Plus',
    totalSpent: 56400.00,
    joinDate: '08 Aug 2022',
    avatarText: 'SM'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'FRESH150',
    discountText: '₹150 OFF Flat',
    terms: 'Min. spend ₹1,500 • New Users Only',
    uses: 1240,
    status: 'Active'
  },
  {
    code: 'ORGANIC20',
    discountText: '20% Discount',
    terms: 'Max ₹300 • Organic Section Only',
    uses: 856,
    status: 'Active'
  },
  {
    code: 'FREESHIP',
    discountText: 'Free Delivery',
    terms: 'Min. spend ₹500 • All Categories',
    uses: 5431,
    status: 'Active'
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Sarah Jenkins',
  email: 's.jenkins@example.com',
  phone: '+1 (555) 0123-4567',
  memberSince: 'October 2022',
  points: 2450
};
