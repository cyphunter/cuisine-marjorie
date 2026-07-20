import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ContactNotificationProps {
  name: string;
  email: string;
  phone?: string;
  participants?: string;
  requestType: string;
  message: string;
}

const row = { margin: "6px 0", fontSize: 14, color: "#262e1e" } as const;
const labelStyle = { color: "#87381a", fontWeight: 600 } as const;

export default function ContactNotificationEmail({
  name,
  email,
  phone,
  participants,
  requestType,
  message,
}: ContactNotificationProps) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>
        Nouvelle demande, {requestType} — {name}
      </Preview>
      <Body
        style={{
          backgroundColor: "#f7f2e7",
          fontFamily: "Figtree, system-ui, sans-serif",
          padding: "24px 0",
        }}
      >
        <Container style={{ margin: "0 auto", padding: "8px 24px", maxWidth: 560 }}>
          <Text
            style={{
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#87381a",
              margin: "0 0 4px",
            }}
          >
            La cuisine à partager de Marjorie · Nouvelle demande
          </Text>
          <Heading style={{ fontSize: 24, color: "#1a2315", margin: "0 0 20px" }}>
            {requestType}
          </Heading>
          <Section
            style={{
              backgroundColor: "#ffffff",
              padding: 24,
              borderRadius: 8,
              border: "1px solid #ede4d0",
            }}
          >
            <Text style={row}>
              <span style={labelStyle}>Nom :</span> {name}
            </Text>
            <Text style={row}>
              <span style={labelStyle}>Email :</span> {email}
            </Text>
            {phone ? (
              <Text style={row}>
                <span style={labelStyle}>Téléphone :</span> {phone}
              </Text>
            ) : null}
            {participants ? (
              <Text style={row}>
                <span style={labelStyle}>Participants / contexte :</span> {participants}
              </Text>
            ) : null}
            <Hr style={{ borderColor: "#ede4d0", margin: "12px 0" }} />
            <Text style={row}>
              <span style={labelStyle}>Nature de la demande :</span> {requestType}
            </Text>
            <Hr style={{ borderColor: "#ede4d0", margin: "12px 0" }} />
            <Text style={{ ...row, whiteSpace: "pre-wrap" }}>{message}</Text>
          </Section>
          <Text style={{ fontSize: 12, color: "#868f78", margin: "16px 0 0", textAlign: "center" }}>
            Répondez directement à cet email pour recontacter {name}.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
