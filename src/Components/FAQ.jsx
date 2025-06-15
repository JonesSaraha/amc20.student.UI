import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqData = [
  {
    question: "How to register a student?",
    answer: `To register an existing student, navigate to the dashboard and check the reenrollment option for existing students during the registration window. For new students, complete the form, and the system will automatically add them to the wait-list. Screening profiles and allocating spots are based on availability. 
    \n\nWatch Video`,
  },
  {
    question: "Do existing students need to register?",
    answer:
      "Yes, registration is mandatory for both new and existing students every semester.",
  },
  {
    question: "Is there a specific timeframe for registration?",
    answer:
      "The registration window typically opens in July to August for the Fall semester and December to January for the Spring semester. Registration links are emailed and available on the website. Due to high demand, early registration is advised.",
  },
  {
    question: "Can I use the same email for multiple student accounts?",
    answer:
      "No, each student must have a unique email address for their account. This ensures proper tracking of progress and communication.",
  },
  {
    question:
      "Completed registration, no login credentials received, what to do?",
    answer:
      "If you have completed the registration but haven't received login credentials, please check your spam folder first. If they are not there, contact us at support@example.com.",
  },
  {
    question:
      "Received email with login details, yet unable to login with default password, what to do?",
    answer:
      "If you received an email with login details but are unable to login with the default password, please try resetting your password using the 'Forgot Password' link on the login page. If you continue to experience issues, contact us at support@example.com.",
  },
  {
    question: "Where can I find homework?",
    answer:
      'Homework assignments are posted on the student dashboard under the "Homework" section. You can also find them in the course materials provided by your instructor.',
  },
  {
    question: "Is there a centralized repository for study materials?",
    answer:
      "Yes, all study materials are available in the 'Resources' section of the student dashboard. This includes past quizzes, classwork, and additional resources for exam preparation.",
  },
  {
    question: "How to upload scores for quiz, classwork, and homework?",
    answer: `To upload scores for quizzes, classwork, and homework, navigate to the 'Scores' section in the student dashboard. There, you can enter your scores manually or upload a file if your instructor has provided that option. Make sure to save your changes after uploading.`,
  },
  {
    question: "When to register for AMC 8, AMC 10, and Math Kangaroo?",
    answer: `Registration for AMC 8, AMC 10, and Math Kangaroo typically opens in the fall. Specific dates will be announced on our website and via email. Make sure to register early as spots are limited.`,
  },
  {
    question: "What to do if we skip a class?",
    answer: `If you skip a class, please inform your instructor as soon as possible. You can catch up on missed material by reviewing the recorded session available in the 'Class Recordings' section of the student dashboard. Additionally, reach out to your classmates for notes and assignments.`,
  },
  {
    question: "Forgot to bring homework, what to do?",
    answer: `If you forgot to bring your homework, please inform your instructor at the beginning of the class. You may be allowed to submit it electronically or bring it in the next class. It's important to communicate with your instructor to avoid penalties.`,
  },
  {
    question: "Is the online program curriculum different from onsite?",
    answer: `The online program curriculum is designed to be equivalent to the onsite curriculum. However, there may be slight variations in delivery methods and resources used. All students, regardless of their mode of learning, will cover the same core topics and objectives.`,
  },
  {
    question: "How to prepare before the class?",
    answer: `To prepare for class, review the assigned readings and complete any pre-class assignments. It's also helpful to familiarize yourself with the topics that will be covered in the upcoming session. If you have any questions, jot them down to ask during class.`,
  },
];

const FAQ = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
        AMC FAQ
      </Typography>

      {faqData.map((faq, index) => (
        <Accordion key={index} sx={{ mb: 1 }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              bgcolor: "white",
              transition: "background-color 0.3s ease",
              "&:hover": {
                backgroundColor: "#b1dc84", // light green on hover
              },
              "&.Mui-expanded": {
                backgroundColor: "#b1dc84", // light green when expanded
              },
            }}
          >
            <Typography fontWeight="500">{faq.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                whiteSpace: "pre-line",
              }}
            >
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  );
};

export default FAQ;

// import React from "react";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Typography,
//   Container,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// const faqItems = [
//   "How to register a student?",
//   "Do existing students need to register?",
//   "Is there a specific timeframe for registration?",
//   "Can I use the same email for multiple student accounts?",
//   "Completed registration, no login credentials received, what to do?",
//   "Received email with login details, yet unable to login with default password, what to do?",
//   "Where can I find homework?",
//   "Is there a centralized repository for study materials?",
//   "How to upload scores for quiz, classwork, and homework?",
//   "When to register for AMC 8, AMC 10, and Math Kangaroo?",
//   "What to do if we skip a class?",
//   "Forgot to bring homework, what to do?",
//   "Is the online program curriculum different from onsite?",
//   "How to prepare before the class?",
// ];

// const FAQ = () => {
//   return (
//     <Container maxWidth="md" sx={{ py: 6 }}>
//       <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
//         AMC FAQ
//       </Typography>

//       {faqItems.map((item, index) => (
//         <Accordion>
//           <AccordionSummary
//             expandIcon={<ExpandMoreIcon />}
//             sx={{
//               transition: "background-color 0.3s ease",
//               "&:hover": {
//                 backgroundColor: "#53b50a", // green on ho
//                 color: "white", // optional: text turns white
//               },
//             }}
//           >
//             <Typography fontWeight="500" color="primary">
//               {item}
//             </Typography>
//           </AccordionSummary>
//           <AccordionDetails>
//             <Typography color="white">[Answer for: {item}]</Typography>
//           </AccordionDetails>
//         </Accordion>
//       ))}
//     </Container>
//   );
// };

// export default FAQ;
