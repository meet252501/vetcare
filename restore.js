const fs = require('fs');
const html = fs.readFileSync('c:\\\\Users\\\\Meet Sutariya\\\\Desktop\\\\website\\\\extracted_09\\\\index.html', 'utf-8');

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) {
  let css = styleMatch[1];
  // Wrap non-global CSS in .landing-page-wrapper
  css = css.replace(/body \{/g, '.landing-page-wrapper {');
  css = css.replace(/body\.modal-open/g, '.landing-page-wrapper.modal-open');
  fs.writeFileSync('c:\\\\Users\\\\Meet Sutariya\\\\Desktop\\\\website\\\\frontend\\\\src\\\\pages\\\\Home.css', css);
}

const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
if (bodyMatch) {
  let body = bodyMatch[1];
  // Remove script tags
  body = body.replace(/<script>[\s\S]*?<\/script>/g, '');
  // Fix React class -> className
  body = body.replace(/class=/g, 'className=');
  // Fix self-closing tags
  body = body.replace(/<img([^>]+[^\/])>/g, '<img$1 />');
  body = body.replace(/<input([^>]+[^\/])>/g, '<input$1 />');
  body = body.replace(/<br>/g, '<br />');
  body = body.replace(/<hr>/g, '<hr />');
  // Fix inline styles
  body = body.replace(/style="([^"]+)"/g, (match, p1) => {
    const parts = p1.split(';').filter(p => p.trim());
    const styleObj = {};
    parts.forEach(p => {
      const [key, val] = p.split(':');
      if (key && val) {
        const camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
        styleObj[camelKey] = val.trim();
      }
    });
    return 'style={' + JSON.stringify(styleObj) + '}';
  });
  // SVG issues
  body = body.replace(/stroke-width/g, 'strokeWidth');
  body = body.replace(/stroke-linecap/g, 'strokeLinecap');
  body = body.replace(/stroke-linejoin/g, 'strokeLinejoin');
  body = body.replace(/fill-rule/g, 'fillRule');
  body = body.replace(/clip-rule/g, 'clipRule');

  const tsx = `import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
console.log('Restored Home.tsx and Home.css from extracted_09');
