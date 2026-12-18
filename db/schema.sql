-- SQL Server schema + seed data for the Mini Product Listing
IF DB_ID('product_listing') IS NULL CREATE DATABASE product_listing;
GO
USE product_listing;
GO

IF OBJECT_ID('dbo.products', 'U') IS NULL
CREATE TABLE products (
  id         INT IDENTITY(1,1) PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  category   VARCHAR(50)   NOT NULL,
  price      DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  created_at DATETIME2     NOT NULL DEFAULT SYSDATETIME()
);
GO

IF NOT EXISTS (SELECT 1 FROM products)
INSERT INTO products (name, category, price) VALUES
('Wireless Mouse',      'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor',     'Displays',    15999.00),
('USB-C Hub',           'Accessories', 1899.00),
('Webcam 1080p',        'Accessories', 2499.00),
('24 inch Monitor',     'Displays',    10999.00),
('Curved Gaming Monitor','Displays',   27999.00),
('Laptop Stand',        'Furniture',   1299.00),
('Ergonomic Chair',     'Furniture',   8999.00),
('Standing Desk',       'Furniture',   18499.00),
('Noise Cancelling Headphones', 'Audio', 7999.00),
('Bluetooth Speaker',   'Audio',       2999.00);
GO
