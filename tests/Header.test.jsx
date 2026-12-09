import { beforeEach, expect, describe, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "@/components/Header";
import useContent from "@/hooks/useContent";
import { renderWithProviders } from "./renderWithProviders";

const NETWORK_TIMEOUT = 10000;
const TEST_TIMEOUT = NETWORK_TIMEOUT + 5000;

function HeaderWhenReady() {
  const { data } = useContent();
  return data ? <Header /> : <p>Loading...</p>;
}

describe("Language and Dark Mode usability", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("language", JSON.stringify("en"));
    localStorage.setItem("theme", JSON.stringify("light"));

    renderWithProviders(<HeaderWhenReady />);
  });

  it("toggles the <html lang> attribute when the language switch is clicked", async () => {
    
    const languageSwitch = await screen.findByTestId("language-switch", {}, { timeout: NETWORK_TIMEOUT });
    expect(document.documentElement).toHaveAttribute("lang", "en");

    await userEvent.click(languageSwitch);
    expect(document.documentElement).toHaveAttribute("lang", "tr");

    await userEvent.click(languageSwitch);
    expect(document.documentElement).toHaveAttribute("lang", "en");
  }, TEST_TIMEOUT);

  it("persists the chosen language in localStorage", async () => {
    
    const languageSwitch = await screen.findByTestId("language-switch", {}, { timeout: NETWORK_TIMEOUT });
    await userEvent.click(languageSwitch);

    expect(JSON.parse(localStorage.getItem("language"))).toBe("tr");
  }, TEST_TIMEOUT);

  it("toggles the <html class> attribute when the dark mode switch is clicked", async () => {
    
    const darkModeSwitch = await screen.findByTestId("dark-mode-switch", {}, { timeout: NETWORK_TIMEOUT });    
    const htmlTag = document.documentElement
    
    await userEvent.click(darkModeSwitch);
    expect(htmlTag).toHaveAttribute("class", "dark");
    
    await userEvent.click(darkModeSwitch);
    expect(htmlTag).toHaveAttribute("class", "light");
  }, TEST_TIMEOUT);

    it("persists the chosen theme in localStorage", async () => {
    
    const darkModeSwitch = await screen.findByTestId("dark-mode-switch", {}, { timeout: NETWORK_TIMEOUT });
    await userEvent.click(darkModeSwitch);

    expect(JSON.parse(localStorage.getItem("theme"))).toBe("dark");
  }, TEST_TIMEOUT);
});

describe("Content Uploading Test", () => {
  it("Header Content Loading Test", async () => {
    renderWithProviders(<HeaderWhenReady />);
    localStorage.setItem("language", JSON.stringify("en"));
    localStorage.setItem("theme", JSON.stringify("light"));

    const darkModeSwitch = await screen.findByTestId("dark-mode-label", {}, { timeout: NETWORK_TIMEOUT });
    expect(darkModeSwitch).toHaveTextContent("DARK MODE");
  })
})
