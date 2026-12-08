package co.inmobiliaria.shared.domain;

import jakarta.persistence.AttributeConverter;

/**
 * Guarda un {@link CodedEnum} en la base de datos por su código ({@code 'venta'}), no por su nombre Java.
 * Cada enum tiene una subclase concreta marcada con {@code @Converter(autoApply = true)}.
 */
public abstract class CodedEnumAttributeConverter<E extends Enum<E> & CodedEnum> implements AttributeConverter<E, String> {

    private final Class<E> type;

    protected CodedEnumAttributeConverter(Class<E> type) {
        this.type = type;
    }

    @Override
    public String convertToDatabaseColumn(E value) {
        return value == null ? null : value.code();
    }

    @Override
    public E convertToEntityAttribute(String code) {
        return code == null ? null : CodedEnum.fromCode(type, code);
    }
}
