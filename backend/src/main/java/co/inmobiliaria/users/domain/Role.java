package co.inmobiliaria.users.domain;

/** Roles del sistema. El rol se valida siempre en el servidor (Fase 2); los guards del frontend son solo UX. */
public enum Role {
    ADMIN,
    USER
}
