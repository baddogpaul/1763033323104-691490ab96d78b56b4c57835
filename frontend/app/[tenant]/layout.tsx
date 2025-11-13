import React from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { getNavigation } from "../../lib/getNavigation";
import { resolveTenant } from "../../lib/api";
import { DEFAULT_THEME } from "../../../shared/types/Theme";

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tenant: string };
}) {
  let schoolData = null;
  let headerNav = { items: [] };
  let footerNav = { items: [] };
  let theme = DEFAULT_THEME;

  try {
    const domain = params.tenant;
    schoolData = await resolveTenant(domain);
    if (schoolData && schoolData.id) {
      headerNav = await getNavigation(schoolData.id, "header");
      footerNav = await getNavigation(schoolData.id, "footer");
      if (schoolData.theme && typeof schoolData.theme === "object") {
        theme = {
          ...DEFAULT_THEME,
          ...schoolData.theme,
        };
      }
    }
  } catch (error) {
    console.error("Error loading tenant layout:", error);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        schoolName={schoolData?.name || "School"}
        logo={schoolData?.logo}
        navigation={headerNav.items}
        theme={theme}
      />
      <main className="flex-1">{children}</main>
      <Footer
        navigation={footerNav.items}
        schoolName={schoolData?.name || "School"}
        theme={theme}
      />
    </div>
  );
}
