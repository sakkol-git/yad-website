import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from "@react-email/components";

export interface NoticeEmailProps {
  heading: string;
  lines: string[];
  action?: { label: string; url: string };
}

/** Plain, reusable message: a heading, some paragraphs and an optional button. */
export default function NoticeEmail({ heading, lines, action }: NoticeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>{heading}</Preview>
      <Body style={{ backgroundColor: "#f6f6f4", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ backgroundColor: "#ffffff", padding: "32px", maxWidth: "560px" }}>
          <Heading style={{ fontSize: "22px", color: "#1a1a1a" }}>{heading}</Heading>
          {lines.map((line, i) => (
            <Text key={i} style={{ fontSize: "15px", lineHeight: "24px", color: "#333333" }}>
              {line}
            </Text>
          ))}
          {action && (
            <Button
              href={action.url}
              style={{
                backgroundColor: "#1f4d3a",
                color: "#ffffff",
                padding: "12px 24px",
                borderRadius: "6px",
                fontSize: "14px",
              }}
            >
              {action.label}
            </Button>
          )}
          <Text style={{ fontSize: "12px", color: "#777777", marginTop: "32px" }}>
            YAD Cambodia
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
