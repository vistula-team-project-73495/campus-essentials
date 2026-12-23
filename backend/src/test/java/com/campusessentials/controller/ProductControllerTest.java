package com.campusessentials.controller;

import com.campusessentials.dto.ProductResponse;
import com.campusessentials.service.ProductService;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ProductService productService;

    @ParameterizedTest
    @ValueSource(strings = {"/api/products", "/api/v1/products"})
    void bothCollectionPathsReturnTheSameProductFields(String path) throws Exception {
        LocalDateTime timestamp = LocalDateTime.of(2026, 1, 15, 10, 20);
        when(productService.findAll()).thenReturn(List.of(new ProductResponse(
                7L,
                "Campus Notebook",
                "A ruled notebook",
                new BigDecimal("12.50"),
                "Notebooks",
                "https://example.test/notebook.jpg",
                42,
                timestamp,
                timestamp
        )));

        mockMvc.perform(get(path))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(7))
                .andExpect(jsonPath("$[0].name").value("Campus Notebook"))
                .andExpect(jsonPath("$[0].description").value("A ruled notebook"))
                .andExpect(jsonPath("$[0].price").value(12.50))
                .andExpect(jsonPath("$[0].category").value("Notebooks"))
                .andExpect(jsonPath("$[0].imageUrl").value("https://example.test/notebook.jpg"))
                .andExpect(jsonPath("$[0].stockQuantity").value(42))
                .andExpect(jsonPath("$[0].createdAt").value("2026-01-15T10:20:00"))
                .andExpect(jsonPath("$[0].updatedAt").value("2026-01-15T10:20:00"));
    }
}
