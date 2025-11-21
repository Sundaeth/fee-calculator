// src/utils/fees.js

// ========== CONFIG ==========

// ค่าธรรมเนียมคงที่
const TIKTOK_TRANSACTION_PERCENT = 3.21; // รวม VAT
const SHOPEE_TRANSACTION_PERCENT = 3.21; // ปกติ
const INFRA_FEE_THB = 1.07; // ต่อออเดอร์

// TikTok: หมวดสินค้า (ตัวอย่าง)
export const TIKTOK_CATEGORIES = {
  lifestyle: {
    key: "lifestyle",
    label: "Lifestyle (~5.35%)",
    commissionPercent: 5.35,
    commerceGrowthPercent: 5.35,
    commerceGrowthCap: 199, // บาท/ออเดอร์
  },
  fashionJewelry: {
    key: "fashionJewelry",
    label: "Fashion / Jewelry (~6.42%)",
    commissionPercent: 6.42,
    commerceGrowthPercent: 6.42,
    commerceGrowthCap: 199,
  },
};

// Shopee: หมวดสินค้า (ตัวอย่าง)
export const SHOPEE_CATEGORIES = {
  nonMallClothes: {
    key: "nonMallClothes",
    label: "Non-Mall – Clothes (Commission ~9.63%)",
    commissionPercent: 9.63, // รวม VAT
    servicePercentXtra: 5.35, // ถ้าเข้าร่วม Xtra / แคมเปญ
  },
  mallLow: {
    key: "mallLow",
    label: "Shopee Mall – Low tier (~5.35%)",
    commissionPercent: 5.35,
    servicePercentXtra: 5.35,
  },
};

// ========== HELPERS ==========

function pctToDecimal(percent) {
  return (Number(percent) || 0) / 100;
}

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isNaN(n) ? fallback : n;
}

// ========== TIKTOK CALC ==========

export function calculateTiktokOrder(input) {
  const {
    itemPrice,
    quantity,
    productCostPerItem,
    sellerDiscountPercent = 0,
    platformDiscountPercent = 0,
    shippingPaidByBuyer = 0,
    categoryKey = "lifestyle",
    joinedGrowthProgram = true,
  } = input;

  const category =
    TIKTOK_CATEGORIES[categoryKey] || TIKTOK_CATEGORIES.lifestyle;

  const qty = num(quantity);
  const price = num(itemPrice);
  const costPerItem = num(productCostPerItem);
  const shipPaid = num(shippingPaidByBuyer);

  const sellerDiscPct = num(sellerDiscountPercent);
  const platformDiscPct = num(platformDiscountPercent);

  // 1) Gross sales ก่อนส่วนลด
  const grossSales = price * qty;

  // 2) ส่วนลดร้าน
  const sellerDiscountValue = grossSales * pctToDecimal(sellerDiscPct);

  // 3) ยอดหลังส่วนลดร้าน (base ของ commission & growth)
  const priceAfterSellerDiscount = grossSales - sellerDiscountValue;

  // 4) ส่วนลดจากแพลตฟอร์ม (โค้ด/coins ฯลฯ)
  const platformDiscountValue =
    grossSales * pctToDecimal(platformDiscPct);

  // 5) ยอดลูกค้าจ่ายจริง
  const customerPayment =
    priceAfterSellerDiscount + shipPaid - platformDiscountValue;

  // 6) Commission
  const commission =
    priceAfterSellerDiscount *
    pctToDecimal(category.commissionPercent);

  // 7) Commerce Growth Fee
  let commerceGrowth = 0;
  if (joinedGrowthProgram) {
    commerceGrowth =
      priceAfterSellerDiscount *
      pctToDecimal(category.commerceGrowthPercent);

    if (category.commerceGrowthCap) {
      commerceGrowth = Math.min(
        commerceGrowth,
        category.commerceGrowthCap
      );
    }
  }

  // 8) Transaction fee
  const transactionFee =
    customerPayment * pctToDecimal(TIKTOK_TRANSACTION_PERCENT);

  // 9) Infra fee
  const infraFee = INFRA_FEE_THB;

  // 10) รวมค่าธรรมเนียมแพลตฟอร์ม
  const totalPlatformFees =
    commission + commerceGrowth + transactionFee + infraFee;

  // 11) ต้นทุนสินค้า
  const totalProductCost = costPerItem * qty;

  // 12) Payout ก่อนหักต้นทุนสินค้า
  const payoutBeforeProductCost =
    customerPayment - totalPlatformFees;

  // 13) กำไรสุทธิ
  const profit = payoutBeforeProductCost - totalProductCost;

  return {
    platform: "tiktok",
    categoryKey,
    grossSales,
    sellerDiscountValue,
    platformDiscountValue,
    priceAfterSellerDiscount,
    customerPayment,
    commission,
    commerceGrowth,
    transactionFee,
    infraFee,
    totalPlatformFees,
    totalProductCost,
    payoutBeforeProductCost,
    profit,
  };
}

// ========== SHOPEE CALC ==========

export function calculateShopeeOrder(input) {
  const {
    itemPrice,
    quantity,
    productCostPerItem,
    sellerDiscountPercent = 0,
    platformDiscountPercent = 0,
    shippingPaidByBuyer = 0,
    categoryKey = "nonMallClothes",
    joinedXtraProgram = false,
    paymentType = "normal", // "normal" | "spaylater" | "spaylaterSpecial"
  } = input;

  const category =
    SHOPEE_CATEGORIES[categoryKey] || SHOPEE_CATEGORIES.nonMallClothes;

  const qty = num(quantity);
  const price = num(itemPrice);
  const costPerItem = num(productCostPerItem);
  const shipPaid = num(shippingPaidByBuyer);

  const sellerDiscPct = num(sellerDiscountPercent);
  const platformDiscPct = num(platformDiscountPercent);

  // Transaction % ตามวิธีจ่าย
  let transactionPercent = SHOPEE_TRANSACTION_PERCENT;
  if (paymentType === "spaylater") {
    transactionPercent = 3;
  } else if (paymentType === "spaylaterSpecial") {
    transactionPercent = 6;
  }

  // 1) Gross sales
  const grossSales = price * qty;

  // 2) ส่วนลดร้าน
  const sellerDiscountValue = grossSales * pctToDecimal(sellerDiscPct);

  // 3) ยอดหลังลดร้าน
  const priceAfterSellerDiscount = grossSales - sellerDiscountValue;

  // 4) ส่วนลดจาก Shopee / coins
  const platformDiscountValue =
    grossSales * pctToDecimal(platformDiscPct);

  // 5) ยอดลูกค้าจ่ายจริง
  const customerPayment =
    priceAfterSellerDiscount + shipPaid - platformDiscountValue;

  // 6) Commission fee
  const commission =
    priceAfterSellerDiscount *
    pctToDecimal(category.commissionPercent);

  // 7) Service fee (Xtra/แคมเปญ)
  let serviceFee = 0;
  if (joinedXtraProgram && category.servicePercentXtra) {
    serviceFee =
      priceAfterSellerDiscount *
      pctToDecimal(category.servicePercentXtra);
  }

  // 8) Transaction fee
  const transactionFee =
    customerPayment * pctToDecimal(transactionPercent);

  // 9) Infra fee
  const infraFee = INFRA_FEE_THB;

  // 10) รวมค่าธรรมเนียม
  const totalPlatformFees =
    commission + serviceFee + transactionFee + infraFee;

  // 11) ต้นทุนสินค้า
  const totalProductCost = costPerItem * qty;

  // 12) Payout ก่อนหักต้นทุน
  const payoutBeforeProductCost =
    customerPayment - totalPlatformFees;

  // 13) กำไรสุทธิ
  const profit = payoutBeforeProductCost - totalProductCost;

  return {
    platform: "shopee",
    categoryKey,
    grossSales,
    sellerDiscountValue,
    platformDiscountValue,
    priceAfterSellerDiscount,
    customerPayment,
    commission,
    serviceFee,
    transactionFee,
    infraFee,
    totalPlatformFees,
    totalProductCost,
    payoutBeforeProductCost,
    profit,
  };
}

// ========== WRAPPER ==========

export function calculateOrderForPlatform(platform, input) {
  if (platform === "tiktok") return calculateTiktokOrder(input);
  if (platform === "shopee") return calculateShopeeOrder(input);
  throw new Error(`Unknown platform: ${platform}`);
}
