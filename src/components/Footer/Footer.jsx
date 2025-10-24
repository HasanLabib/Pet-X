import React from "react";
import { Link, NavLink } from "react-router";
import { FaSquareXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
const socialLinks = [
  {
    name: "Twitter",
    url: "https://twitter.com",
    icon: <FaSquareXTwitter />,
  },
  { name: "Facebook", url: "https://facebook.com", icon: <FaFacebookF /> },
  { name: "Instagram", url: "https://instagram.com", icon: <FaInstagram /> },
];
const list = ["Information", "Privacy Policy", "Terms & Conditions", "Join Us"];
const list_links = [
  "https://www.sciencedirect.com/topics/computer-science/meta-information",
  "https://x.com/en/privacy",
  "https://www.facebook.com/terms/",
  "/signup",
];
const Footer = () => {
  return (
    <div className="bg-base-200">
      <footer className="footer sm:footer-horizontal  text-base-content p-10 w-11/12 mx-auto">
        <aside>
          <Link to={`/`}><img src="../logo.svg" className=""/></Link>
          <p>
            Pet-X
            <br />
            Providing reliable tech since 1992
          </p>
          <nav>
            <h6 className="footer-title">Social Links</h6>
            <div className="grid grid-flow-col gap-4">
              {socialLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.url}
                  target="_blank"
                  className="text-2xl hover:text-[#632EE3]"
                >
                  {link.icon}
                </Link>
              ))}
            </div>
          </nav>
        </aside>
        <nav>
          <h6 className="footer-title">Services</h6>
          <Link to="/services/1" className="link link-hover hover:text-primary">
            Deluxe Winter Paw & Pad Treatment
          </Link>
          <Link to="/services/2" className="link link-hover hover:text-primary">
            Heated Luxury Boarding (Cozy Suite)
          </Link>
          <Link to="/services/3" className="link link-hover hover:text-primary">
            Cold-Weather Coat Consultation & Fitting
          </Link>
          <Link to="/services/4" className="link link-hover hover:text-primary">
            Deep Moisturizing Winter Groom Package
          </Link>
          <Link to="/services/5" className="link link-hover hover:text-primary">
            Antifreeze & De-Icer Safety Seminar
          </Link>
          <Link to="/services/6" className="link link-hover hover:text-primary">
            Indoor Winter Enrichment Daycare Pass
          </Link>
        </nav>

        <nav>
          <h6 className="footer-title">Legal</h6>
          <ul>
            
              {list.map((item, i) => (
                <li key={i} className={`mb-2 hover:text-primary`}>
                  <Link to={list_links[i]}>{item}</Link>
                </li>
              ))}
            
          </ul>
        </nav>
        <nav>
          <h3 className="footer-title mb-3">Contact Us</h3>

          <a
            href="https://www.google.com/maps?q=9400+S+Normandie+Ave+Los+Angeles,+CA+90044"
            target="_blank"
            className="flex items-center gap-2 hover:text-primary"
          >
            <img
              src="https://cdn.prod.website-files.com/6614055ffed6aec1f0c79429/66141f613264496a8889789a_location-purple-circle-pet-x-webflow-template.svg"
              alt="Location Icon"
              className="w-8 h-8"
            />
            <span>9400 S Normandie Ave, Los Angeles (CA)</span>
          </a>

          <a
            href="mailto:contact@pet.com"
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <img
              src="https://cdn.prod.website-files.com/6614055ffed6aec1f0c79429/66141f6155811eeea42f7731_envelope-yellow-circle-pet-x-webflow-template.svg"
              alt="Email Icon"
              className="w-8 h-8"
            />
            <span>contact@pet-x.com</span>
          </a>

          <a
            href="tel:+2358349130"
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <img
              src="https://cdn.prod.website-files.com/6614055ffed6aec1f0c79429/66141f49d078a83220d4ac04_phone-blue-circle-pet-x-webflow-template.svg"
              alt="Phone Icon"
              className="w-8 h-8"
            />
            <span>(235) 834-9130</span>
          </a>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;
