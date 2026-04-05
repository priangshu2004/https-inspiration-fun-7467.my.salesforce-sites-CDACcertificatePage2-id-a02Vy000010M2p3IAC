const certificateData = [
  { label: "Certificate ID", value: "FSP/2026/4710280382" },
  { label: "Candidate", value: "Raj Ratna Rana" },
  {
    label: "Assessment Name",
    value: "Certificate Program in Cloud Computing Engineering (Azure / AWS)",
  },
  { label: "Candidate Email", value: "raj0072005@gmail.com" },
  { label: "Date of issue", value: "02/04/2026" },
  { label: "Percentage Marks Overall", value: "95.00" },
];

const detailsElement = document.querySelector("#details");

const detailRows = certificateData
  .map(
    ({ label, value }) => `
      <p class="detail-row">
        <span class="label">${label}</span>
        <span>: ${value}</span>
      </p>
    `,
  )
  .join("");

detailsElement.innerHTML = `
  ${detailRows}
`;
