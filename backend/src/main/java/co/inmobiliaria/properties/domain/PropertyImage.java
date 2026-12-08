package co.inmobiliaria.properties.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/** Foto del inmueble. El orden lo da la columna {@code position} de {@code property_images}. */
@Embeddable
public class PropertyImage {

    @Column(nullable = false, length = 500)
    private String url;

    @Column(nullable = false, length = 160)
    private String alt;

    protected PropertyImage() {
    }

    public PropertyImage(String url, String alt) {
        this.url = url;
        this.alt = alt;
    }

    public String getUrl() {
        return url;
    }

    public String getAlt() {
        return alt;
    }
}
