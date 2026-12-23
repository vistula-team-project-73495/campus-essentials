package com.campusessentials.integration;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.client.ResourceAccessException;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PartnerProductServiceTest {
    @Mock PartnerProductClient client;

    @Test
    void returnsPartnerProductsWhenAvailable() {
        when(client.fetchProducts()).thenReturn(List.of(
                new PartnerProductDTO(4L, "Calculator", "Scientific", new BigDecimal("89.99"),
                        "Calculators", null, 20)));
        PartnerProductService.PartnerResult result = new PartnerProductService(client).getProducts();
        assertTrue(result.status().available());
        assertEquals(1, result.products().size());
    }

    @Test
    void returnsUnavailableStatusWithoutThrowing() {
        when(client.fetchProducts()).thenThrow(new ResourceAccessException("Connection timed out"));
        PartnerProductService.PartnerResult result = new PartnerProductService(client).getProducts();
        assertFalse(result.status().available());
        assertTrue(result.products().isEmpty());
        assertEquals("Connection timed out", result.status().message());
    }
}
