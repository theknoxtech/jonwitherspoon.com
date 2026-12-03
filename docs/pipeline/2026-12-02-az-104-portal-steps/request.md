# Request (word for word)

/devpipeline:build Add Azure portal (GUI) steps alongside the Azure CLI steps in all 13 AZ-104 labs, so both can be learned. Source: docs/study/az-104/labs.json (rendered to labs.docx by make_docs.py and into the app's Labs tab by exam_apps/az-104/source/build.mjs). Every Build step gets a portal route (blade names, buttons, fields, what you should see) next to its CLI command; break-it and fix steps get a portal route too. Recon checks each click path against Microsoft Learn; anything unconfirmed is marked "check the current portal", never invented. Keep all lab safety rules (no open 22/3389, clean-up order, rg-az104-labNN, East US 2). Prior run: docs/pipeline/2026-11-25-az-104-study/. Base on dev.

## Answers from Jon
(none yet)

Prototype review answers (2026-12-02): approve for hardening; yes, create a project-local venv and install python-docx 1.2.0 to regenerate labs.docx and run the Word test; yes, fix the three contradictions (lab 12 break-it 5 soft-delete text, lab 10 next hop wording, lab 11 NSG on NICs vs subnet); clean-up portal routes in a later run.
