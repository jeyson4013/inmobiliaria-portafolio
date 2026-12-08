package co.inmobiliaria.leads.infrastructure;

import co.inmobiliaria.leads.domain.LeadSource;
import co.inmobiliaria.shared.domain.CodedEnumAttributeConverter;
import jakarta.persistence.Converter;

/** Guarda {@link LeadSource} por su código en la base de datos. */
@Converter(autoApply = true)
public class LeadSourceConverter extends CodedEnumAttributeConverter<LeadSource> {

    public LeadSourceConverter() {
        super(LeadSource.class);
    }
}
