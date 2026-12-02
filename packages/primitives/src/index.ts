/**
 * Framework-neutral accessibility contracts.
 *
 * Every role, ARIA relation, keyboard semantic and stable `data-*` attribute
 * lives here. Framework packages render the elements and call these getters;
 * they must not reimplement any of it.
 */
export * from './types';
export * from './button';
export * from './checkbox';
export * from './field';
export * from './fieldset';
export * from './form';
export * from './input';
export * from './radio-group';
export * from './switch';
export * from './toggle';
export * from './tabs';
export * from './dialog';
