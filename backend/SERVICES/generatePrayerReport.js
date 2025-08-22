import PDFDocument from "pdfkit";
import moment from "moment";

export const generatePrayerReport = (res, logs, month, userName = "User") => {
  const doc = new PDFDocument({ margin: 50 });
  const monthName = moment(month).format("MMMM YYYY");

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=prayer-report-${month}.pdf`);
  doc.pipe(res);

  doc.fontSize(20).text(`${userName}'s Prayer Report`, { align: "center" });
  doc.moveDown().fontSize(14).text(`Month: ${monthName}`, { align: "center" });
  doc.moveDown().text("Summary", { underline: true });

  const totalDays = logs.length;
  const totalCompleted = logs.reduce((sum, log) => sum + (log.totalCompleted || 0), 0);
  const totalQadha = logs.reduce((sum, log) => sum + (log.totalQadha || 0), 0);

  doc.text(`Total Days Logged: ${totalDays}`);
  doc.text(`Total Prayers Completed: ${totalCompleted}`);
  doc.text(`Total Qadha Prayers: ${totalQadha}`);
  doc.moveDown().text("Daily Details", { underline: true });

  logs.forEach(log => {
    const date = moment(log.date).format("DD MMM YYYY");
    doc.moveDown(0.5).text(`📅 ${date}`);

    for (const [name, record] of Object.entries(log.prayers)) {
      const status = record.completed ? "✅ Completed"
                    : record.qadha ? "❌ Qadha"
                    : "⏳ Pending";
      doc.text(` - ${name}: ${status}${record.note ? ` | Note: ${record.note}` : ""}`);
    }
  });

  doc.end();
};
