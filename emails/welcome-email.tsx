import { Body, Button, Container, Head, Heading, Html, Preview, Text } from 'react-email';

type WelcomeEmailProps = { name: string; dashboardUrl: string };

export default function WelcomeEmail({ name, dashboardUrl }: WelcomeEmailProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>Your Acme account is ready</Preview>
      <Body style={{ backgroundColor: '#f6f6f6', fontFamily: 'Arial, sans-serif' }}>
        <Container style={{ backgroundColor: '#ffffff', maxWidth: '480px', padding: '32px' }}>
          <Heading as="h1" style={{ fontSize: '22px' }}>
            Welcome, {name}
          </Heading>
          <Text>Your account is ready. Pick up where you left off:</Text>
          <Button
            href={dashboardUrl}
            style={{ backgroundColor: '#136F55', borderRadius: '6px', color: '#ffffff', padding: '12px 20px' }}
          >
            Open your dashboard
          </Button>
          <Text style={{ color: '#666666', fontSize: '13px' }}>
            Didn&apos;t sign up? You can safely ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

WelcomeEmail.PreviewProps = {
  name: 'Ada',
  dashboardUrl: 'https://acme.com/dashboard',
} satisfies WelcomeEmailProps;
