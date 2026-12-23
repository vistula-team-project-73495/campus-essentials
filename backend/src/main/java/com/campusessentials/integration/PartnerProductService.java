package com.campusessentials.integration;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;

import java.util.List;

@Service
public class PartnerProductService {
    private static final Logger log = LoggerFactory.getLogger(PartnerProductService.class);
    private final PartnerProductClient client;

    public PartnerProductService(PartnerProductClient client) {
        this.client = client;
    }

    public PartnerResult getProducts() {
        try {
            return new PartnerResult(client.fetchProducts(), new PartnerStatus(true, "Partner API connected"));
        } catch (RestClientException ex) {
            log.warn("Partner product integration is unavailable: {}", ex.getMessage());
            return new PartnerResult(List.of(), new PartnerStatus(false, ex.getMessage()));
        }
    }

    public record PartnerResult(List<PartnerProductDTO> products, PartnerStatus status) {}
}
