package com.campusessentials.integration;

import java.math.BigDecimal;

public record PartnerProductDTO(Long id, String name, String description, BigDecimal price,
                                String category, String imageUrl, Integer stockQuantity) {}
