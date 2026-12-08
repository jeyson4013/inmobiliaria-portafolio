package co.inmobiliaria.shared.config;

import java.time.Clock;

import co.inmobiliaria.shared.domain.CodedEnum;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.core.convert.converter.ConverterFactory;
import org.springframework.format.FormatterRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;

@Configuration(proxyBeanMethods = false)
@OpenAPIDefinition(info = @Info(
        title = "API Inmobiliaria",
        version = "v1",
        description = "Catálogo de inmuebles en Medellín, contacto de interesados y agenda de visitas."))
public class WebConfig implements WebMvcConfigurer {

    /** Reloj inyectable: en producción UTC del sistema; en pruebas, un reloj fijo. */
    @Bean
    Clock clock() {
        return Clock.systemUTC();
    }

    /** Parámetros de la URL como {@code ?operation=venta} se convierten al enum por su código. */
    @Override
    public void addFormatters(FormatterRegistry registry) {
        registry.addConverterFactory(new StringToCodedEnumFactory());
    }

    private static final class StringToCodedEnumFactory implements ConverterFactory<String, CodedEnum> {

        @Override
        public <T extends CodedEnum> Converter<String, T> getConverter(Class<T> targetType) {
            return source -> {
                for (T constant : targetType.getEnumConstants()) {
                    if (constant.code().equals(source)) {
                        return constant;
                    }
                }
                throw new IllegalArgumentException("Valor no válido");
            };
        }
    }
}
