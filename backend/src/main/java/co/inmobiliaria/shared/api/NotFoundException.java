package co.inmobiliaria.shared.api;

/** El recurso no existe (404). El mensaje es para el usuario: genérico y sin datos internos. */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
