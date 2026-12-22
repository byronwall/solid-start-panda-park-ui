import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { HttpStatusCode } from "@solidjs/start";
import { css } from "styled-system/css";
import { VStack } from "styled-system/jsx";
import { Heading, Text } from "~/components/ui";

export default function NotFoundRoute() {
  return (
    <VStack minH="dvh" justify="center" gap="3" p="6">
      <Title>Page not found</Title>
      <HttpStatusCode code={404} />
      <Heading as="h1" textStyle="2xl">
        Page not found
      </Heading>
      <Text color="fg.muted">No page has this address.</Text>
      <A href="/" class={css({ textDecoration: "underline" })}>
        Go to the home page
      </A>
    </VStack>
  );
}
