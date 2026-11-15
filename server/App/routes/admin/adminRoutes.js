
const express = require("express");
const adminRoutes = express.Router();

const authController = require("../../controllers/admin/authController");
const adminAuth = require("../../models/adminAuth");

const colorRoutes = require("./colorRoutes");
const materialRoutes = require("./materialRoutes");
const sliderRoutes = require("./sliderRoutes");
const countryRoutes = require("./countryRoutes");
const faqRoutes = require("./faqRoutes");
const categoryRoutes = require("./categoryRoutes.js");
const subCategoryRoutes = require("./subcategoryRoutes.js");
const subSubcategoryRoutes = require("./subSubcategoryRoutes.js");
const productRoutes = require("./productRoutes");
const whyChooseUsRoutes = require("./whyChooseUsRoutes");
const testimonialRoutes = require("./testimonialRoutes");
const orderRoutes = require("./orderRoutes");

// Admin login
adminRoutes.post("/login", authController.login);

// Existing routes
adminRoutes.use("/color", colorRoutes);
adminRoutes.use("/material", materialRoutes);
adminRoutes.use("/slider", sliderRoutes);
adminRoutes.use("/country", countryRoutes);
adminRoutes.use("/faq", faqRoutes);
adminRoutes.use("/category", categoryRoutes);
adminRoutes.use("/subcategory", subCategoryRoutes);
adminRoutes.use("/subsubcategory", subSubcategoryRoutes);
adminRoutes.use("/product", productRoutes);
adminRoutes.use("/whychooseus", whyChooseUsRoutes);
adminRoutes.use("/testimonial", testimonialRoutes);

// Protected admin order routes
adminRoutes.use("/order", adminAuth, orderRoutes);

module.exports = adminRoutes;
