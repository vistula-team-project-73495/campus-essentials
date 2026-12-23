package com.campusessentials.integration;

import java.math.BigDecimal;

public record CatalogProductDTO(String id, String name, String description, BigDecimal price,
                                String category, String imageUrl, Integer stockQuantity,
                                String source, String sourceName) {}
