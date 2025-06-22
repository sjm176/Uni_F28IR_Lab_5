-- Insert samples
INSERT INTO Products (name, description, price) VALUES
('Laptop', 'A powerful laptop', 999.99),
('Coffee Mug', 'A mug for coffee', 12.50),
('Headphones', 'Noise cancelling', 199.99),
('Air Conditioner', 'Well needed in this heatwave', 150.99),
('Paddling pool', 'Again, seeing a theme of items Im choosing', 39.99),
('Better Laptop', 'A powerfuller laptop', 1299.99);

-- Check for duplicates
select 	p.name, p.description, p.price, count(*)
from	products p
group by 1, 2, 3;
-- put the names in the query below
select	p.*
from	products p
where	p.name in ('Laptop', 'Coffee Mug', 'Headphones');
-- Get the ids of the records you want top delete
delete from products p
where	p.id in (4, 5, 6);