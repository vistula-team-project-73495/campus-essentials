package com.campusessentials.integration;

import java.util.List;

public record CatalogResponse(List<CatalogProductDTO> products, boolean partnerAvailable,
                              String partnerMessage) {}
