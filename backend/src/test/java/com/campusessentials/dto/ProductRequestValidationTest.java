package com.campusessentials.dto;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ProductRequestValidationTest {
    private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

    @Test
    void rejectsBlankNameNonPositivePriceAndNegativeStock() {
        ProductRequest invalid = new ProductRequest(" ", null, new BigDecimal("0"), null, null, -1);
        assertFalse(validator.validate(invalid).isEmpty());
    }

    @Test
    void acceptsValidProduct() {
        ProductRequest valid = new ProductRequest("Desk notebook", "Ruled pages",
                new BigDecimal("8.50"), "Notebooks", null, 10);
        assertTrue(validator.validate(valid).isEmpty());
    }
}
