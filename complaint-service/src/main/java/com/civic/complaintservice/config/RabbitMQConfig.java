package com.civic.complaintservice.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
@Configuration
public class RabbitMQConfig {

    @Value("${civic.rabbitmq.exchange}")
    private String exchange;

    @Value("${civic.rabbitmq.queue.created}")
    private String createdQueue;

    @Value("${civic.rabbitmq.routing-key.created}")
    private String createdRoutingKey;

    @Bean
    public TopicExchange civicExchange() {
        return new TopicExchange(exchange);
    }

    @Bean
    public Queue complaintCreatedQueue() {
        return new Queue(createdQueue, true);
    }

    @Bean
    public Binding createdBinding(Queue complaintCreatedQueue, TopicExchange civicExchange) {
        return BindingBuilder.bind(complaintCreatedQueue).to(civicExchange).with(createdRoutingKey);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}