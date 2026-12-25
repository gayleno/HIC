---
fileType: Business_Use_Case
identifier: BUC
count: 1
name: Receiving_Orders
relatedBevent: "[[EVT1-Customer_Orders_Pizza]]"
description: Customer contacts the business to place an order for pizza. They are asked how they will obtain their pizza when it is made, and when the pizza needs to be ready. The customer provides the relevant information, then indicates the types and quantities of pizza they would like to add to the order. The pizza details are confirmed and the customer is informed of the price, then asked how they will pay for the transaction. The customer indicates their preferred method of payment. The order details are confirmed and the interaction ends.
trigger: Customer requests to place order.
preconditions: Kitchen is currently accepting new orders; stock levels are known so order is not accepted for pizzas with out-of-stock ingredients.
interestedStakeholders:
  - "[[STK1-CEO-Pizza_Palace]]"
activeStakeholders:
  - "[[STK2-Cashier-Pizza_Palace]]"
tags:
  - business_use_case
aliases:
  - Receiving_Orders
  - BUC1
---
# BUC1 - Receiving_Orders
---
**Business Event**: [[EVT1-Customer_Orders_Pizza]]

---
**Description**: Customer contacts the business to place an order for pizza. They are asked how they will obtain their pizza when it is made, and when the pizza needs to be ready. The customer provides the relevant information, then indicates the types and quantities of pizza they would like to add to the order. The pizza details are confirmed and the customer is informed of the price, then asked how they will pay for the transaction. The customer indicates their preferred method of payment. The order details are confirmed and the interaction ends.

---
**Trigger**: Customer requests to place order.

---
**Preconditions**: Kitchen is currently accepting new orders; stock levels are known so order is not accepted for pizzas with out-of-stock ingredients.

---
**Interested Stakeholders**: [[STK1-CEO-Pizza_Palace]]

---
**Active Stakeholders**: [[STK2-Cashier-Pizza_Palace]]

---
**Outcome**: Order is received and specific number of certain pizzas can be prepared for a specified time, with a shared agreement on cost and how the customer will take possession of the ordered items.

---
**Outstanding Issues**: If customer chooses delivery, need to consider how delivery driver might accept payment for transaction.

---
> [!success] ## Normal Case Steps
> 1. Receive customer request to order.
> 2. Obtain order details including type of order, when to prepare the order, customer name, and customer phone number.
> 3. Obtain pizza details including type and quantities of pizzas.
> 4. Confirm pizza details.
> 5. Inform customer of price.
> 6. Capture preferred payment method.
> 7. Confirm order details.
> 8. End interaction.
---

> [!caution] ## Alternative Steps
> *Add Alternative Steps throughout the flow of normal case steps, as they occur.*
---

> [!error] ## Exception Steps
> *Include Exception Steps to handle undesired outcomes.*
