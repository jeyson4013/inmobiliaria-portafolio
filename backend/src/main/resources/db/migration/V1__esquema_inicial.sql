-- Esquema inicial: usuarios, inmuebles (con imágenes y amenidades) y leads.
-- Las reglas de negocio básicas viven también aquí (CHECK, UNIQUE, FK): la base de datos es la última barrera.
-- Los índices de rendimiento del catálogo y las métricas se agregan en la Fase 4, midiendo antes y después.

CREATE EXTENSION IF NOT EXISTS unaccent; -- búsqueda sin tildes ("belen" encuentra "Belén")

-- Usuarios ------------------------------------------------------------------
CREATE TABLE users (
    id              UUID         PRIMARY KEY,
    full_name       VARCHAR(80)  NOT NULL,
    email           VARCHAR(120) NOT NULL,
    phone           VARCHAR(20)  NOT NULL,
    password_hash   VARCHAR(100) NOT NULL,
    role            VARCHAR(10)  NOT NULL,
    failed_logins   INTEGER      NOT NULL DEFAULT 0,
    locked_until    TIMESTAMPTZ,
    token_version   INTEGER      NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT users_role_check  CHECK (role IN ('ADMIN', 'USER')),
    CONSTRAINT users_email_lower CHECK (email = lower(email))
);
CREATE UNIQUE INDEX users_email_uk ON users (email);

-- Inmuebles -----------------------------------------------------------------
CREATE TABLE properties (
    id              UUID          PRIMARY KEY,
    slug            VARCHAR(120)  NOT NULL,
    title           VARCHAR(120)  NOT NULL,
    description     VARCHAR(4000) NOT NULL,
    operation       VARCHAR(20)   NOT NULL,
    property_type   VARCHAR(20)   NOT NULL,
    status          VARCHAR(20)   NOT NULL,
    price_cop       BIGINT        NOT NULL,
    admin_fee_cop   BIGINT,
    area_m2         NUMERIC(8, 2) NOT NULL,
    bedrooms        INTEGER       NOT NULL,
    bathrooms       INTEGER       NOT NULL,
    parking_spots   INTEGER       NOT NULL,
    stratum         INTEGER       NOT NULL,
    floor           INTEGER,
    year_built      INTEGER,
    neighborhood    VARCHAR(80)   NOT NULL,
    commune         VARCHAR(40)   NOT NULL,
    address         VARCHAR(160),
    latitude        NUMERIC(9, 6) NOT NULL,
    longitude       NUMERIC(9, 6) NOT NULL,
    is_featured     BOOLEAN       NOT NULL DEFAULT false,
    published_at    TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CONSTRAINT properties_operation_check CHECK (operation IN ('venta', 'arriendo')),
    CONSTRAINT properties_type_check      CHECK (property_type IN ('apartamento', 'apartaestudio', 'penthouse')),
    CONSTRAINT properties_status_check    CHECK (status IN ('disponible', 'reservado', 'vendido', 'arrendado')),
    CONSTRAINT properties_commune_check   CHECK (commune IN ('El Poblado', 'Laureles-Estadio', 'Belén', 'La América', 'Robledo', 'Buenos Aires')),
    CONSTRAINT properties_price_check     CHECK (price_cop >= 0 AND (admin_fee_cop IS NULL OR admin_fee_cop >= 0)),
    CONSTRAINT properties_area_check      CHECK (area_m2 > 0),
    CONSTRAINT properties_rooms_check     CHECK (bedrooms >= 0 AND bathrooms >= 0 AND parking_spots >= 0),
    CONSTRAINT properties_stratum_check   CHECK (stratum BETWEEN 1 AND 6),
    CONSTRAINT properties_coords_check    CHECK (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
);
CREATE UNIQUE INDEX properties_slug_uk ON properties (slug);

CREATE TABLE property_images (
    property_id UUID         NOT NULL REFERENCES properties (id) ON DELETE CASCADE,
    position    INTEGER      NOT NULL,
    url         VARCHAR(500) NOT NULL,
    alt         VARCHAR(160) NOT NULL,
    PRIMARY KEY (property_id, position)
);

CREATE TABLE property_amenities (
    property_id UUID        NOT NULL REFERENCES properties (id) ON DELETE CASCADE,
    position    INTEGER     NOT NULL,
    amenity     VARCHAR(30) NOT NULL,
    PRIMARY KEY (property_id, position),
    CONSTRAINT property_amenities_check CHECK (amenity IN (
        'piscina', 'gimnasio', 'porteria_24h', 'ascensor', 'balcon', 'terraza', 'zona_bbq',
        'juegos_infantiles', 'coworking', 'parqueadero_visitantes', 'vista_ciudad', 'pet_friendly'))
);

-- Leads (contactos de interesados) -------------------------------------------
CREATE TABLE leads (
    id                UUID          PRIMARY KEY,
    full_name         VARCHAR(80)   NOT NULL,
    phone             VARCHAR(20)   NOT NULL,
    email             VARCHAR(120)  NOT NULL,
    message           VARCHAR(1000),
    property_id       UUID          REFERENCES properties (id) ON DELETE SET NULL,
    source            VARCHAR(30)   NOT NULL,
    consent_accepted  BOOLEAN       NOT NULL,
    created_at        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    first_contact_at  TIMESTAMPTZ,
    CONSTRAINT leads_source_check  CHECK (source IN ('formulario_detalle', 'formulario_contacto', 'whatsapp')),
    CONSTRAINT leads_consent_check CHECK (consent_accepted)
);
