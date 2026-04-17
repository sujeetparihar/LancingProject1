import React from "react";
import LogoHeader from "./LogoHeader";
import ContactImage from "./ContactImage";
import ContactForm from "./ContactForm";

const ContactRoutes = () => {
  return (
    <div className=" overflow-hidden">
      <LogoHeader></LogoHeader>
      <ContactImage></ContactImage>
      <ContactForm></ContactForm>
    </div>
  );
};

export default ContactRoutes;
