import { Body, Html, Text } from 'react-email';

type ContactEmailProps = { from: string; message: string };

export default function ContactEmail({ from, message }: ContactEmailProps) {
  return (
    <Html lang="en">
      <Body style={{ fontFamily: 'Arial, sans-serif' }}>
        <Text>New message from {from}:</Text>
        <Text style={{ whiteSpace: 'pre-wrap' }}>{message}</Text>
      </Body>
    </Html>
  );
}
