package com.civic.aitriage.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    @Value("${civic.rabbitmq.exchange}")
    private String exchange;

    @Value("${civic.rabbitmq.queue.created}")
    private String createdQueue;

    @Value("${civic.rabbitmq.routing-key.created}")
    private String createdRoutingKey;

    @Value("${civic.rabbitmq.queue.routed}")
    private String routedQueue;

    @Value("${civic.rabbitmq.routing-key.routed}")
    private String routedRoutingKey;

    @Bean
    public TopicExchange civicExchange() {
        return new TopicExchange(exchange);
    }

    @Bean
    public Queue complaintCreatedQueue() {
        return new Queue(createdQueue, true);
    }

    @Bean
    public Queue complaintRoutedQueue() {
        return new Queue(routedQueue, true);
    }

    @Bean
    public Binding createdBinding() {
        return BindingBuilder.bind(complaintCreatedQueue()).to(civicExchange()).with(createdRoutingKey);
    }

    @Bean
    public Binding routedBinding() {
        return BindingBuilder.bind(complaintRoutedQueue()).to(civicExchange()).with(routedRoutingKey);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}