import {

  FileText,

  Download,

  CheckCircle2,

  ArrowRight,

} from "lucide-react";



import { useNavigate } from "react-router-dom";



import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";



interface Props {

  score: number;

}



export default function ExecutiveHeader({

  score,

}: Props) {

  const navigate = useNavigate();



  const downloadReport = () => {

    const doc = new jsPDF({

      orientation: "portrait",

      unit: "mm",

      format: "a4",

    });



    const generated = new Date();



    /* ------------------------------------------------ */

    /* Header                                           */

    /* ------------------------------------------------ */



    doc.setFillColor(15, 23, 42);

    doc.rect(0, 0, 210, 30, "F");



    doc.setFont("helvetica", "bold");

    doc.setFontSize(24);

    doc.setTextColor(255, 255, 255);



    doc.text("CloudWise AI", 15, 16);



    doc.setFontSize(11);

    doc.setTextColor(180, 220, 255);



    doc.text(

      "Enterprise Executive Optimization Report",

      15,

      23

    );



    /* ------------------------------------------------ */

    /* Report Details                                   */

    /* ------------------------------------------------ */



    doc.setTextColor(30, 41, 59);



    doc.setFont("helvetica", "bold");

    doc.setFontSize(18);



    doc.text("Executive Summary", 15, 42);



    doc.setFont("helvetica", "normal");

    doc.setFontSize(11);



    doc.text(

      `Generated: ${generated.toLocaleString()}`,

      15,

      50

    );



    doc.text(

      `Optimization Score: ${score.toFixed(0)}%`,

      15,

      57

    );



    doc.setDrawColor(220);

    doc.line(15, 62, 195, 62);



    /* ------------------------------------------------ */

    /* Executive Overview                               */

    /* ------------------------------------------------ */



    doc.setFont("helvetica", "bold");

    doc.setFontSize(15);



    doc.text("Executive Overview", 15, 73);



    doc.setFont("helvetica", "normal");

    doc.setFontSize(11);



    const overview =

      "CloudWise AI analyzed the monitored cloud infrastructure and generated optimization recommendations using utilization metrics, pricing intelligence, policy evaluation, and AI-driven explainability. The recommendations are designed to reduce cloud expenditure while maintaining operational stability and minimizing deployment risk.";



    const overviewLines = doc.splitTextToSize(

      overview,

      180

    );



    doc.text(

      overviewLines,

      15,

      81

    );



    /* ------------------------------------------------ */

    /* KPI Table                                        */

    /* ------------------------------------------------ */



    autoTable(doc, {

      startY: 105,



      head: [

        [

          "Metric",

          "Value",

        ],

      ],



      body: [

        [

          "Optimization Score",

          `${score.toFixed(0)}%`,

        ],

        [

          "Assessment",

          score >= 90

            ? "Excellent"

            : score >= 75

            ? "Good"

            : score >= 50

            ? "Moderate"

            : "Needs Attention",

        ],

        [

          "AI Engine",

          "CloudWise AI Optimization",

        ],

        [

          "Monitoring",

          "Real-time",

        ],

      ],



      styles: {

        fontSize: 10,

        cellPadding: 4,

      },



      headStyles: {

        fillColor: [14, 165, 233],

      },



      alternateRowStyles: {

        fillColor: [245, 248, 252],

      },

    });



    const tableEnd =

      (doc as any).lastAutoTable.finalY + 12;



    /* ------------------------------------------------ */

    /* Recommendations                                  */

    /* ------------------------------------------------ */



    doc.setFont("helvetica", "bold");

    doc.setFontSize(15);



    doc.text(

      "Recommended Actions",

      15,

      tableEnd

    );



    doc.setFont("helvetica", "normal");

    doc.setFontSize(11);



    const actions = [

      "• Review all AI-generated optimization recommendations.",

      "• Approve low-risk optimization opportunities.",

      "• Monitor infrastructure after implementation.",

      "• Schedule periodic cost audits.",

      "• Continuously monitor cloud utilization.",

    ];



    doc.text(

      actions,

      18,

      tableEnd + 9

    );



    const remarksY =

      tableEnd + 48;



    doc.setFont("helvetica", "bold");

    doc.setFontSize(15);



    doc.text(

      "Executive Remarks",

      15,

      remarksY

    );



    doc.setFont("helvetica", "normal");

    doc.setFontSize(11);



    const remarks =

      "The infrastructure demonstrates healthy optimization potential. CloudWise AI recommends reviewing the generated recommendations before applying infrastructure changes. Human approval is advised prior to executing production optimizations.";



    const remarkLines =

      doc.splitTextToSize(

        remarks,

        180

      );



    doc.text(

      remarkLines,

      15,

      remarksY + 8

    );

    /* ------------------------------------------------ */

    /* Footer                                           */

    /* ------------------------------------------------ */



    doc.setDrawColor(220);

    doc.line(15, 275, 195, 275);



    doc.setFont("helvetica", "italic");

    doc.setFontSize(10);

    doc.setTextColor(120);



    doc.text(

      "Generated by CloudWise AI • Enterprise Cloud Cost Optimization Platform",

      15,

      282

    );



    doc.text(

      `Generated on ${generated.toLocaleDateString()} ${generated.toLocaleTimeString()}`,

      15,

      288

    );



    doc.save("CloudWise-Executive-Report.pdf");

  };



  return (

    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

      <div>

        <div className="flex items-center gap-3">

          <FileText

            size={24}

            className="text-cyan-400"

          />



          <div>

            <p className="text-xs uppercase tracking-[0.22em] text-cyan-400">

              Executive Report

            </p>



            <h1 className="mt-1 text-4xl font-bold text-white">

              Executive Summary

            </h1>

          </div>

        </div>



        <p className="mt-4 max-w-2xl text-slate-400">

          AI-generated executive overview of cloud utilization,

          optimization opportunities, projected business impact,

          and optimization confidence.

        </p>

      </div>



      <div className="flex flex-col items-end gap-4">

        <div

          className="

            rounded-3xl

            border

            border-cyan-400/20

            bg-gradient-to-br

            from-cyan-500/10

            to-indigo-500/10

            backdrop-blur-xl

            px-8

            py-5

            shadow-[0_15px_40px_rgba(34,211,238,0.12)]

          "

        >

          <p className="text-xs uppercase tracking-wider text-cyan-300">

            Optimization Score

          </p>



          <h2 className="mt-2 text-5xl font-bold text-white">

            {score.toFixed(0)}%

          </h2>

        </div>



        <div className="flex flex-wrap justify-end gap-3">

          <button

            onClick={() =>

              navigate("/recommendations")

            }

            className="

              flex

              items-center

              gap-2

              rounded-xl

              border

              border-white/10

              bg-white/5

              px-4

              py-2

              text-white

              transition-all

              duration-300

              hover:bg-white/10

            "

          >

            <ArrowRight size={16} />

            Review Recommendations

          </button>



          <button

            onClick={() =>

              navigate("/approval-workflow")

            }

            className="

              flex

              items-center

              gap-2

              rounded-xl

              bg-gradient-to-r

              from-cyan-500

              via-sky-500

              to-indigo-500

              px-4

              py-2

              font-semibold

              text-white

              transition-all

              duration-300

              hover:scale-[1.02]

            "

          >

            <CheckCircle2 size={16} />

            Approve Recommendations

          </button>



          <button

            onClick={downloadReport}

            className="

              flex

              items-center

              gap-2

              rounded-xl

              border

              border-cyan-400/20

              bg-cyan-500/10

              px-4

              py-2

              text-cyan-300

              transition-all

              duration-300

              hover:bg-cyan-500/20

            "

          >

            <Download size={16} />

            Download Report

          </button>

        </div>

      </div>

    </div>

  );

}