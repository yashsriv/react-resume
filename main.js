import { fileURLToPath } from "url";
import { dirname } from "path";

import React from "react";

import ReactPDF from "@react-pdf/renderer";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#E4E4E4",
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
});

const Resume = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text>Section #1</Text>
      </View>
      <View style={styles.section}>
        <Text>Section #2</Text>
      </View>
    </Page>
  </Document>
);

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

ReactPDF.render(<Resume />, `${__dirname}/resume.pdf`);
