import User from "../models/user.model.js";
import bcrypt from "bcrypt";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{10,15}$/;

export const registerUser = async (data) => {
  const { name, email, phone, password } = data;

  // 1. Name validation
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    throw new Error("Full Name is required and must be at least 2 characters.");
  }

  // 2. Email validation
  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    throw new Error("Please provide a valid email address.");
  }
  const cleanEmail = email.trim().toLowerCase();

  // Check duplicate email
  const existingUser = await User.findOne({ email: cleanEmail });
  if (existingUser) {
    throw new Error("An account with this email address already exists.");
  }

  // 3. Phone validation
  const cleanPhone = phone ? String(phone).trim() : "";
  if (!cleanPhone || !PHONE_REGEX.test(cleanPhone.replace(/[\s-]/g, ""))) {
    throw new Error("Please provide a valid mobile number (10 to 15 digits).");
  }

  // 4. Password validation
  if (!password || typeof password !== "string" || password.trim().length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }

  const hashed = await bcrypt.hash(password.trim(), 10);
  
  const user = await User.create({
    ...data,
    name: name.trim(),
    email: cleanEmail,
    phone: cleanPhone,
    password: hashed,
  });

  return user;
};

export const loginUser = async (data) => {
  const { email, password } = data;

  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    throw new Error("Please enter a valid email address.");
  }
  if (!password || typeof password !== "string") {
    throw new Error("Password is required.");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password.");
  }

  return user;
};