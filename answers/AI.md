# AI

## Question 1
Model id shown by LM Studio: granite-4.0-micro

## Question 2
alignSelf: 'flex-end' puts the bubble on the right and 'flex-start' on the left.

## Question 3
About 1.3 seconds on my laptop for "What is React?" in Explain mode, with the model already loaded (request sent to LM Studio and timed with a script).

## Question 4
With this version of the code there is no error handling: the request fails with an unhandled error and no answer ever appears. It is a problem because the user cannot tell whether the app is working, slow or broken, or what to do about it.

## Question 5
try runs the code that may fail (the call to the model). catch runs only if it fails and shows the error message. finally runs in both cases and turns the loading indicator off.

## Question 6
Topic: SQL. The model asked:

Great! SQL stands for Structured Query Language. Can you tell me what does "Structured" refer to in this context?

## Question 7
My instruction (mode "Revision plan"): You are a study coach. The student gives you a topic or an exam. Write a revision plan in 5 short numbered steps, each with a time in minutes, and end with one question to test themselves.

I tested it with React, SQL and Java. An answer I am happy with (React):

1. 20 min: Understand the core concepts of React - components, JSX syntax, state management, props, event handling, lifecycle methods.
2. 15 min: Learn about hooks (useState, useEffect) and how they can replace class-based components in modern React applications.
3. 25 min: Explore common libraries and tools used with React like Redux for state management, React Router for navigation, Axios or Fetch API for making HTTP requests.
4. 30 min: Practice building a small project using React to solidify your understanding of the concepts covered above. This can be a simple todo list application or a weather app.
5. 10 min: Review and test yourself by creating a short quiz that covers all the topics you studied today.

Question: What are the differences between useState and useEffect hooks in React?
