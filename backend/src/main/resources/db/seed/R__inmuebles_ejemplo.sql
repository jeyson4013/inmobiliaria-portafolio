-- Datos de ejemplo SOLO para desarrollo y pruebas (perfil dev/test): los 12 inmuebles que usaba el mock del frontend.
-- Migración repetible: si este archivo cambia, Flyway la vuelve a aplicar; ON CONFLICT evita duplicados.
-- Los ids son fijos para que los enlaces y las pruebas sean estables.

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000001', 'apartamento-provenza-el-poblado', 'Apartamento moderno en Provenza', 'A pasos de la zona gastronómica de Provenza. Cocina abierta, balcón con vista a la ciudad y acabados de lujo.', 'venta', 'apartamento', 'disponible', 890000000, 650000, 98, 2, 2, 1, 6, 8, 2021, 'Provenza', 'El Poblado', NULL, 6.2088, -75.5657, true, '2026-10-28T14:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000001', 0, 'https://picsum.photos/seed/provenza-1/1200/800', 'Apartamento moderno en Provenza — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000001', 1, 'https://picsum.photos/seed/provenza-2/1200/800', 'Apartamento moderno en Provenza — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000001', 2, 'https://picsum.photos/seed/provenza-3/1200/800', 'Apartamento moderno en Provenza — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000001', 3, 'https://picsum.photos/seed/provenza-4/1200/800', 'Apartamento moderno en Provenza — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 0, 'piscina') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 1, 'gimnasio') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 2, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 3, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 4, 'balcon') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000001', 5, 'vista_ciudad') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000002', 'penthouse-los-balsos-el-poblado', 'Penthouse con terraza en Los Balsos', 'Penthouse dúplex con terraza privada, jacuzzi y vista panorámica al valle de Aburrá. Unidad cerrada con amplias zonas verdes.', 'venta', 'penthouse', 'disponible', 1850000000, 1200000, 210, 3, 4, 3, 6, 15, 2019, 'Los Balsos', 'El Poblado', NULL, 6.1958, -75.5585, true, '2026-10-25T15:30:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000002', 0, 'https://picsum.photos/seed/balsos-1/1200/800', 'Penthouse con terraza en Los Balsos — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000002', 1, 'https://picsum.photos/seed/balsos-2/1200/800', 'Penthouse con terraza en Los Balsos — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000002', 2, 'https://picsum.photos/seed/balsos-3/1200/800', 'Penthouse con terraza en Los Balsos — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000002', 3, 'https://picsum.photos/seed/balsos-4/1200/800', 'Penthouse con terraza en Los Balsos — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 0, 'piscina') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 1, 'gimnasio') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 2, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 3, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 4, 'terraza') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 5, 'zona_bbq') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000002', 6, 'vista_ciudad') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000003', 'apartaestudio-manila-el-poblado', 'Apartaestudio amoblado en Manila', 'Ideal para nómadas digitales y ejecutivos. Amoblado, con coworking en el edificio y cerca de la estación Poblado del metro.', 'arriendo', 'apartaestudio', 'disponible', 3800000, 320000, 42, 1, 1, 0, 5, 5, 2022, 'Manila', 'El Poblado', NULL, 6.2112, -75.5716, true, '2026-11-02T13:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000003', 0, 'https://picsum.photos/seed/manila-1/1200/800', 'Apartaestudio amoblado en Manila — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000003', 1, 'https://picsum.photos/seed/manila-2/1200/800', 'Apartaestudio amoblado en Manila — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000003', 2, 'https://picsum.photos/seed/manila-3/1200/800', 'Apartaestudio amoblado en Manila — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000003', 3, 'https://picsum.photos/seed/manila-4/1200/800', 'Apartaestudio amoblado en Manila — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000003', 0, 'coworking') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000003', 1, 'gimnasio') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000003', 2, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000003', 3, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000003', 4, 'pet_friendly') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000004', 'apartamento-el-tesoro-el-poblado', 'Apartamento familiar cerca de El Tesoro', 'Tres habitaciones, estudio y parqueadero doble. Cerca del centro comercial El Tesoro y colegios.', 'arriendo', 'apartamento', 'disponible', 7500000, 890000, 145, 3, 3, 2, 6, 10, 2017, 'El Tesoro', 'El Poblado', NULL, 6.1985, -75.5548, false, '2026-10-18T16:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000004', 0, 'https://picsum.photos/seed/tesoro-1/1200/800', 'Apartamento familiar cerca de El Tesoro — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000004', 1, 'https://picsum.photos/seed/tesoro-2/1200/800', 'Apartamento familiar cerca de El Tesoro — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000004', 2, 'https://picsum.photos/seed/tesoro-3/1200/800', 'Apartamento familiar cerca de El Tesoro — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000004', 3, 'https://picsum.photos/seed/tesoro-4/1200/800', 'Apartamento familiar cerca de El Tesoro — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 0, 'piscina') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 1, 'juegos_infantiles') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 2, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 3, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 4, 'balcon') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000004', 5, 'parqueadero_visitantes') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000005', 'apartamento-laureles-circular', 'Apartamento en Laureles, sector Circular', 'Barrio tradicional, tranquilo y caminable. Cerca de la avenida Nutibara, parques y comercio de barrio.', 'venta', 'apartamento', 'disponible', 520000000, 380000, 92, 3, 2, 1, 5, 4, 2012, 'Laureles', 'Laureles-Estadio', NULL, 6.2445, -75.5958, true, '2026-10-30T12:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000005', 0, 'https://picsum.photos/seed/laureles-1/1200/800', 'Apartamento en Laureles, sector Circular — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000005', 1, 'https://picsum.photos/seed/laureles-2/1200/800', 'Apartamento en Laureles, sector Circular — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000005', 2, 'https://picsum.photos/seed/laureles-3/1200/800', 'Apartamento en Laureles, sector Circular — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000005', 3, 'https://picsum.photos/seed/laureles-4/1200/800', 'Apartamento en Laureles, sector Circular — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000005', 0, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000005', 1, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000005', 2, 'balcon') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000005', 3, 'pet_friendly') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000006', 'apartamento-estadio-arriendo', 'Apartamento cerca al Estadio Atanasio Girardot', 'Excelente conectividad: a 5 minutos de la estación Estadio del metro y de la Unidad Deportiva.', 'arriendo', 'apartamento', 'disponible', 2900000, 250000, 75, 2, 2, 1, 4, 6, 2015, 'Estadio', 'Laureles-Estadio', NULL, 6.2565, -75.5885, false, '2026-10-22T17:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000006', 0, 'https://picsum.photos/seed/estadio-1/1200/800', 'Apartamento cerca al Estadio Atanasio Girardot — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000006', 1, 'https://picsum.photos/seed/estadio-2/1200/800', 'Apartamento cerca al Estadio Atanasio Girardot — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000006', 2, 'https://picsum.photos/seed/estadio-3/1200/800', 'Apartamento cerca al Estadio Atanasio Girardot — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000006', 3, 'https://picsum.photos/seed/estadio-4/1200/800', 'Apartamento cerca al Estadio Atanasio Girardot — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000006', 0, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000006', 1, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000006', 2, 'gimnasio') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000007', 'apartamento-conquistadores', 'Apartamento remodelado en Conquistadores', 'Totalmente remodelado, cocina integral nueva y excelente iluminación natural.', 'venta', 'apartamento', 'reservado', 610000000, 420000, 110, 3, 2, 1, 5, 3, 2008, 'Conquistadores', 'Laureles-Estadio', NULL, 6.2488, -75.5832, false, '2026-10-12T14:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000007', 0, 'https://picsum.photos/seed/conquistadores-1/1200/800', 'Apartamento remodelado en Conquistadores — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000007', 1, 'https://picsum.photos/seed/conquistadores-2/1200/800', 'Apartamento remodelado en Conquistadores — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000007', 2, 'https://picsum.photos/seed/conquistadores-3/1200/800', 'Apartamento remodelado en Conquistadores — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000007', 3, 'https://picsum.photos/seed/conquistadores-4/1200/800', 'Apartamento remodelado en Conquistadores — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000007', 0, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000007', 1, 'balcon') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000007', 2, 'parqueadero_visitantes') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000008', 'apartamento-belen-rosales', 'Apartamento en Belén Rosales', 'Unidad con piscina y zonas infantiles, ideal para familias. Cerca de la Avenida 80.', 'venta', 'apartamento', 'disponible', 395000000, 310000, 78, 3, 2, 1, 4, 9, 2018, 'Rosales', 'Belén', NULL, 6.2295, -75.5965, true, '2026-10-27T13:30:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000008', 0, 'https://picsum.photos/seed/belen-1/1200/800', 'Apartamento en Belén Rosales — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000008', 1, 'https://picsum.photos/seed/belen-2/1200/800', 'Apartamento en Belén Rosales — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000008', 2, 'https://picsum.photos/seed/belen-3/1200/800', 'Apartamento en Belén Rosales — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000008', 3, 'https://picsum.photos/seed/belen-4/1200/800', 'Apartamento en Belén Rosales — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000008', 0, 'piscina') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000008', 1, 'juegos_infantiles') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000008', 2, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000008', 3, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000008', 4, 'zona_bbq') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000009', 'apartamento-la-mota-belen', 'Apartamento en La Mota con vista', 'Sector residencial con clima fresco y vista a la ciudad. Unidad cerrada con gimnasio.', 'arriendo', 'apartamento', 'disponible', 3200000, 290000, 85, 3, 2, 1, 5, 12, 2016, 'La Mota', 'Belén', NULL, 6.2138, -75.6048, false, '2026-10-20T15:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000009', 0, 'https://picsum.photos/seed/lamota-1/1200/800', 'Apartamento en La Mota con vista — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000009', 1, 'https://picsum.photos/seed/lamota-2/1200/800', 'Apartamento en La Mota con vista — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000009', 2, 'https://picsum.photos/seed/lamota-3/1200/800', 'Apartamento en La Mota con vista — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000009', 3, 'https://picsum.photos/seed/lamota-4/1200/800', 'Apartamento en La Mota con vista — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000009', 0, 'gimnasio') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000009', 1, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000009', 2, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000009', 3, 'vista_ciudad') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000009', 4, 'balcon') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000010', 'apartamento-simon-bolivar-la-america', 'Apartamento en Simón Bolívar', 'Cerca de la estación Floresta del metro y del parque de La América. Excelente precio por m².', 'venta', 'apartamento', 'disponible', 340000000, 210000, 72, 2, 2, 1, 4, 5, 2014, 'Simón Bolívar', 'La América', NULL, 6.2478, -75.6045, false, '2026-10-15T12:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000010', 0, 'https://picsum.photos/seed/simonbolivar-1/1200/800', 'Apartamento en Simón Bolívar — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000010', 1, 'https://picsum.photos/seed/simonbolivar-2/1200/800', 'Apartamento en Simón Bolívar — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000010', 2, 'https://picsum.photos/seed/simonbolivar-3/1200/800', 'Apartamento en Simón Bolívar — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000010', 3, 'https://picsum.photos/seed/simonbolivar-4/1200/800', 'Apartamento en Simón Bolívar — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000010', 0, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000010', 1, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000010', 2, 'balcon') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000011', 'apartamento-pilarica-robledo', 'Apartamento en Pilarica', 'Cerca de universidades y del cerro El Volador. Buena opción de inversión para renta.', 'arriendo', 'apartamento', 'disponible', 1900000, 150000, 64, 2, 1, 0, 4, 2, 2010, 'Pilarica', 'Robledo', NULL, 6.2742, -75.5825, false, '2026-10-08T14:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000011', 0, 'https://picsum.photos/seed/pilarica-1/1200/800', 'Apartamento en Pilarica — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000011', 1, 'https://picsum.photos/seed/pilarica-2/1200/800', 'Apartamento en Pilarica — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000011', 2, 'https://picsum.photos/seed/pilarica-3/1200/800', 'Apartamento en Pilarica — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000011', 3, 'https://picsum.photos/seed/pilarica-4/1200/800', 'Apartamento en Pilarica — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000011', 0, 'porteria_24h') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000011', 1, 'pet_friendly') ON CONFLICT DO NOTHING;

INSERT INTO properties (id, slug, title, description, operation, property_type, status, price_cop, admin_fee_cop, area_m2, bedrooms, bathrooms, parking_spots, stratum, floor, year_built, neighborhood, commune, address, latitude, longitude, is_featured, published_at)
VALUES ('00000000-0000-4000-8000-000000000012', 'apartamento-loreto-buenos-aires', 'Apartamento en Loreto cerca al tranvía', 'A pocas cuadras del tranvía de Ayacucho. Ideal como primera vivienda.', 'venta', 'apartamento', 'vendido', 285000000, 180000, 68, 3, 2, 0, 3, 7, 2013, 'Loreto', 'Buenos Aires', NULL, 6.2385, -75.5585, false, '2026-09-30T13:00:00.000Z')
ON CONFLICT (id) DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000012', 0, 'https://picsum.photos/seed/loreto-1/1200/800', 'Apartamento en Loreto cerca al tranvía — foto 1') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000012', 1, 'https://picsum.photos/seed/loreto-2/1200/800', 'Apartamento en Loreto cerca al tranvía — foto 2') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000012', 2, 'https://picsum.photos/seed/loreto-3/1200/800', 'Apartamento en Loreto cerca al tranvía — foto 3') ON CONFLICT DO NOTHING;
INSERT INTO property_images (property_id, position, url, alt) VALUES ('00000000-0000-4000-8000-000000000012', 3, 'https://picsum.photos/seed/loreto-4/1200/800', 'Apartamento en Loreto cerca al tranvía — foto 4') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000012', 0, 'ascensor') ON CONFLICT DO NOTHING;
INSERT INTO property_amenities (property_id, position, amenity) VALUES ('00000000-0000-4000-8000-000000000012', 1, 'porteria_24h') ON CONFLICT DO NOTHING;

