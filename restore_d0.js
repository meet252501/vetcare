const fs = require('fs');

const htmlPath = 'c:\\\\Users\\\\Meet Sutariya\\\\Desktop\\\\website\\\\extracted_d0\\\\index.html';
const html = fs.readFileSync(htmlPath, 'utf-8');

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) {
  let css = styleMatch[1];
  css = css.replace(/body \{/g, '.landing-page-wrapper {');
  css = css.replace(/body\.modal-open/g, '.landing-page-wrapper.modal-open');
  // Avoid overriding global * selector
  css = css.replace(/\* \{/g, '.landing-page-wrapper * {');
  css = css.replace(/html \{/g, '.landing-page-wrapper-html {');
  fs.writeFileSync('c:\\\\Users\\\\Meet Sutariya\\\\Desktop\\\\website\\\\frontend\\\\src\\\\pages\\\\Home.css', css);
}

const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
if (bodyMatch) {
  let body = bodyMatch[1];

  body = body.replace(/<script>[\s\S]*?<\/script>/g, '');
  
  // HTML to JSX conversions
  body = body.replace(/class=/g, 'className=');
  body = body.replace(/<img([^>]+[^\/])>/g, '<img$1 />');
  body = body.replace(/<input([^>]+[^\/])>/g, '<input$1 />');
  body = body.replace(/<br>/g, '<br />');
  body = body.replace(/<hr>/g, '<hr />');
  
  // Attributes
  body = body.replace(/stroke-width/g, 'strokeWidth');
  body = body.replace(/stroke-linecap/g, 'strokeLinecap');
  body = body.replace(/stroke-linejoin/g, 'strokeLinejoin');
  body = body.replace(/fill-rule/g, 'fillRule');
  body = body.replace(/clip-rule/g, 'clipRule');
  
  // Inline styles
  body = body.replace(/style="([^"]+)"/g, (match, p1) => {
    const parts = p1.split(';').filter(p => p.trim());
    const styleObj = {};
    parts.forEach(p => {
      const [key, val] = p.split(':');
      if (key && val) {
        let camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
        styleObj[camelKey] = val.trim();
      }
    });
    return 'style={' + JSON.stringify(styleObj) + '}';
  });

  // Replace links to point to React Router paths
  // Connect all pages
  body = body.replace(/href="[^"]*?"/g, (match) => {
    if (match.includes('Our care') || match.includes('Services') || match.includes('Service')) return 'href="/doctors"';
    if (match.includes('Appointments') || match.includes('Book a visit')) return 'href="/booking"';
    if (match.includes('Stories') || match.includes('Meet our patients')) return 'href="/pet-profile"';
    if (match.includes('Emergency') || match.includes('Urgent')) return 'href="/consult"';
    if (match.includes('FAQ')) return 'href="/intake"';
    if (match.includes('login') || match.includes('Log in') || match.includes('Portal')) return 'href="/admin"';
    return match; // fallback
  });

  // We should replace `<a href="...">` with React Router `<Link to="...">`
  body = body.replace(/<a([^>]+)href="([^"]+)"([^>]*)>/g, '<Link$1to="$2"$3>');
  body = body.replace(/<\/a>/g, '</Link>');
  // But some might just be `#` links. Let's fix that.
  body = body.replace(/to="#"/g, 'to="/"');

  const tsx = `import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 900);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="landing-page-wrapper">
      <motion.div 
        className="progress" 
        style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
      />
      ${body}
    </div>
  );
};

export default Home;
`;

  fs.writeFileSync('c:\\\\Users\\\\Meet Sutariya\\\\Desktop\\\\website\\\\frontend\\\\src\\\\pages\\\\Home.tsx', tsx);
}
console.log('Restored d0 template to Home.tsx and Home.css');
