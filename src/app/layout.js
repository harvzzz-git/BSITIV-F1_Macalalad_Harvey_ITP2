import './globals.css';

export const metadata = {
  title: 'Harvey\'s Portfolio',
  description: 'Personal portfolio of a BSIT student',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}