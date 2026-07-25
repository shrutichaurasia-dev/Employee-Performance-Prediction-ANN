from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet
from datetime import datetime
import os


def generate_pdf(employee_data, prediction, recommendations):

    os.makedirs("reports", exist_ok=True)

    filename = f"reports/Employee_Report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    elements = []

    elements.append(Paragraph("<b><font size=18>PerformAI</font></b>", styles["Title"]))
    elements.append(Paragraph("AI Employee Performance Prediction Report", styles["Heading2"]))
    elements.append(Paragraph("<br/>", styles["Normal"]))

    elements.append(Paragraph("<b>Employee Details</b>", styles["Heading2"]))

    for key, value in employee_data.items():
        elements.append(Paragraph(f"{key}: {value}", styles["Normal"]))

    elements.append(Paragraph("<br/>", styles["Normal"]))

    elements.append(Paragraph(f"<b>Predicted Performance Rating:</b> {prediction}", styles["Heading2"]))

    elements.append(Paragraph("<br/>", styles["Normal"]))

    elements.append(Paragraph("<b>Recommendations</b>", styles["Heading2"]))

    for rec in recommendations:
        elements.append(Paragraph(f"• {rec}", styles["Normal"]))

    elements.append(Paragraph("<br/>", styles["Normal"]))

    elements.append(
        Paragraph(
            f"Generated on: {datetime.now().strftime('%d-%m-%Y %I:%M %p')}",
            styles["Normal"],
        )
    )

    doc.build(elements)

    return filename