
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-accent">Electronics</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Apparel</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Home Goods</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Books</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-accent">Our Story</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Careers</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-accent">Contact Us</a></li>
              <li><a href="#" className="text-sm hover:text-accent">FAQ</a></li>
              <li><a href="#" className="text-sm hover:text-accent">Shipping & Returns</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 2.8 3.2 3 5.2-2.7-1.7-5.5-2.5-8.3-2.5-.7 0-1.5.1-2.2.2-3.4-.6-6.4-2.1-8.7-4.4-1.2 2.1-.7 4.9 1.1 6.6-1.3-.1-2.5-.5-3.5-1.1v.1c0 2.5 1.8 4.7 4.1 5.2-.8.2-1.6.3-2.4.1 1 2.9 3.8 4.4 6.8 4.4-2.2 1.7-5 2.8-8.1 2.8-.5 0-1 0-1.5-.1 3 1.9 6.5 3 10.2 3 9.4 0 14.5-7.8 14.5-14.5v-.6c1-.7 1.8-1.6 2.5-2.7z"></path></svg>
              </a>
              <a href="#" className="hover:text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Zenith eCommerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
