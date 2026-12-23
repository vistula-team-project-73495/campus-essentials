package com.campusessentials.integration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;

@Component
public class PartnerProductClient {
    private final RestClient restClient;
    private final String endpoint;

    public PartnerProductClient(@Value("${partner.api.base-url:}") String baseUrl,
                                @Value("${partner.api.connect-timeout:2s}") java.time.Duration connectTimeout,
                                @Value("${partner.api.response-timeout:3s}") java.time.Duration responseTimeout) {
        String normalized = baseUrl == null ? "" : baseUrl.trim().replaceAll("/+$", "");
        this.endpoint = normalized.isBlank() ? "" : normalized + "/api/v1/products";
        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(connectTimeout);
        requestFactory.setReadTimeout(responseTimeout);
        this.restClient = RestClient.builder().requestFactory(requestFactory).build();
    }

    public List<PartnerProductDTO> fetchProducts() {
        if (endpoint.isBlank()) throw new RestClientException("PARTNER_API_BASE_URL is not configured");
        List<PartnerProductDTO> products = restClient.get().uri(endpoint).retrieve()
                .body(new ParameterizedTypeReference<>() {});
        if (products == null) throw new RestClientException("Partner API returned an empty response body");
        return products;
    }
}
