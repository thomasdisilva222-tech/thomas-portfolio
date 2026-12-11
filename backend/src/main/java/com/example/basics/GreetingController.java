package com.example.basics;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;



@RestController 
public class GreetingController {

       private final Greetingservices greetingservices;

       public GreetingController(Greetingservices greetingservices){
           this.greetingservices = greetingservices;
       }

       @GetMapping("/greet")
       public String greet() {
           return greetingservices.greet();
       }
       

}
