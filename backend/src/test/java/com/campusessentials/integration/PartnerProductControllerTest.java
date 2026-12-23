package com.campusessentials.integration;

import com.campusessentials.dto.ProductResponse;
import com.campusessentials.service.ProductService;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PartnerProductControllerTest {
    @Test
    void catalogKeepsLocalProductsWhenPartnerIsUnavailable() {
        PartnerProductService partnerService = mock(PartnerProductService.class);
        ProductService productService = mock(ProductService.class);
        when(productService.findAll()).thenReturn(List.of(new ProductResponse(2L, "Notebook", null,
                new BigDecimal("10.00"), "Paper", null, 3, null, null)));
        when(partnerService.getProducts()).thenReturn(new PartnerProductService.PartnerResult(
                List.of(), new PartnerStatus(false, "Partner offline")));

        CatalogResponse response = new PartnerProductController(partnerService, productService).catalog();

        assertFalse(response.partnerAvailable());
        assertEquals(1, response.products().size());
        assertEquals("LOCAL-2", response.products().get(0).id());
        assertEquals("LOCAL", response.products().get(0).source());
    }
}
