export const inbox = "hello@deevotics.com";
export const types = [
  "General Inquiry",
  "Software Development",
  "Product Demo",
  "Product Inquiry",
  "Technical Support",
  "Partnership",
];
export const limits = {
  Name: 100,
  Company: 150,
  Email: 254,
  Phone: 25,
  Inquiry: 30,
  Product: 20,
  Service: 20,
  City: 100,
  Factories: 5,
  Message: 1500,
};
export const serviceIds = [
  "custom",
  "mobile",
  "web",
  "saas",
  "api",
  "cloud",
  "architecture",
  "maintenance",
];
export function validate(raw) {
  const errors = {},
    data = {};
  for (const [key, max] of Object.entries(limits)) {
    const v = raw[key] ?? "";
    if (
      typeof v !== "string" ||
      v.length > max ||
      /[\p{Cc}]/u.test(key === "Message" ? v.replace(/[\r\n\t]/g, "") : v)
    )
      errors[key] = "Enter valid text up to " + max + " characters.";
    else data[key] = v.trim();
  }
  const {
    Name,
    Inquiry,
    Email,
    Phone,
    Service,
    Company,
    Product,
    Factories,
    Message,
  } = data;
  if (!Name) errors.Name = "Enter your name.";
  if (!types.includes(Inquiry)) errors.Inquiry = "Select an inquiry type.";
  if (!Email && !Phone) errors.Email = "Provide an email or phone number.";
  if (
    Email &&
    !/^[a-z0-9_%+~-]+(?:\.[a-z0-9_%+~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(
      Email,
    )
  )
    errors.Email = "Check your email address.";
  if (
    Phone &&
    (!/^\+?[0-9 ()-]+$/.test(Phone) ||
      !/^\d{7,15}$/.test(Phone.replace(/\D/g, "")))
  )
    errors.Phone = "Enter a phone number with 7–15 digits.";
  if (
    Inquiry === "Software Development" ? !serviceIds.includes(Service) : Service
  )
    errors.Service = "Select a service.";
  if (
    Inquiry?.startsWith("Product")
      ? !["one", "work"].includes(Product)
      : Product
  )
    errors.Product = "Select a product.";
  if (Inquiry === "Product Demo") {
    if (Product !== "one")
      errors.Product = "Work is in preview. Choose Product Inquiry.";
    if (!Company) errors.Company = "Enter your company.";
  } else if (!Message && Product !== "work")
    errors.Message = "Tell us how we can help.";
  if (
    Factories &&
    (Product !== "one" || !/^\d{1,5}$/.test(Factories) || Number(Factories) < 1)
  )
    errors.Factories = "Enter a positive factory count.";
  return { errors, data };
}
