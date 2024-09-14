import { useRef, Component } from 'react';
import Personal_Information from './Personal_Information';
import Academic_Information from './Academic_Information';
import ProjectsAndSkills from './ProjectsAndSkills'; // Assuming renamed for consistency
import Resume from '../resumePart'; // Assuming this component generates the final CV
import ReactToPrint from "react-to-print";

interface CVState {
  step: number;

  // Personal Details
  firstName: string;
  lastName: string;

  // Personal Address
  same_country_residence: boolean;
  country: string;
  current_address: string;
  current_area: string;
  city: string;
  zip: string;

  // Personal Contacts
  professional_email_address: string;
  active_phone_number: string;

  // Education
  education: boolean;
  no_of_education_institutions: number;
  multiple_country_studies: boolean;

  // Education Institution Detail
  education_institution_name: string[]; // Array to hold institution names
  education_institution_city: string[];
  education_institution_state: string[];
  education_institution_country: string[];

  // Your Education Information
  education_title_name: string[]; // Array to hold education titles
  education_graduation_date: string[];
  education_degree: string[];
  education_GPA: string[]; // Assuming string for now (could be number if needed)
  education_SAT_GRE_bool: boolean[];
  education_SAT_GRE_score: string[];

  // What did you Learn From Education
  education_coursework: string[];
  educational_projects: string[];

  // If any study abroad courses
  education_study_abroad: boolean;
  no_of_study_aborad: number;

  // Handle More locations
  study_aborad_education_institution_name: string[];
  study_aborad_education_institution_city: string[];
  study_aborad_education_institution_country: string[];
  study_aborad_education_start_date: string[];
  study_aborad_education_graduation_date: string[];
  study_aborad_education_description: string[];

  // Experience
  experience: boolean;
  no_of_experiences: number;
  experience_organization: string[];
  experience_city: string[];
  experience_state: string[];
  experience_position_title: string[];
  experience_start_date: string[];
  experience_end_date: string[];
  experience_description: string[];

  // Leadership & Activities
  leadership_activities: boolean;
  no_of_activities: number;
  activity_organization: string[];
  activity_city: string[];
  activity_state: string[];
  activity_role: string[];
  activity_start_date: string[];
  activity_end_date: string[];
  activity_description: string[];

  // Projects & Skills (Using separate string fields for simplicity)
  projects: string;
  laboratory_experience: string;
  technology_experience: string;
  languages: string;

  // Additional Information
  interests: string[];
  certifications: string[];

  // References
  references_available: boolean;
  references: string[];
}

class RefeereClass {
    resumeRef = useRef<HTMLDivElement>(null);
}

class questionsForCV extends Component<CVState> {
    state = {
        step: 1,

        // Personal Details
        firstName: '',
        lastName: '',

        // Personal Address
        same_country_residence: true,
        country: '',
        current_address: '',
        current_area: '',
        city: '',
        zip: '',

        // Personal Contacts
        professional_email_address: '',
        active_phone_number: '',

        // Education
        education: false,
        no_of_education_institutions: 0,
        multiple_country_studies: false,

        // Education Institution Detail
        education_institution_name: [],
        education_institution_city: [],
        education_institution_state: [],
        education_institution_country: [],

        // Your Education Information
        education_title_name: [],
        education_graduation_date: [],
        education_degree: [],
        education_GPA: [],
        education_SAT_GRE_bool: [],
        education_SAT_GRE_score: [],

        // What did you Learn From Education
        education_coursework: [],
        educational_projects: [],

        // If any study abroad courses
        education_study_abroad: false,
        no_of_study_aborad: 0,

        // Handle More locations
        study_aborad_education_institution_name: [],
        study_aborad_education_institution_city: [],
        study_aborad_education_institution_country: [],
        study_aborad_education_start_date: [],
        study_aborad_education_graduation_date: [],
        study_aborad_education_description: [],

        // Experience
        experience: false,
        no_of_experiences: 0,
        experience_organization: [],
        experience_city: [],
        experience_state: [],
        experience_position_title: [],
        experience_start_date: [],
        experience_end_date: [],
        experience_description: [],

        // Leadership & Activities
        leadership_activities: false,
        no_of_activities: 0,
        activity_organization: [],
        activity_city: [],
        activity_state: [],
        activity_role: [],
        activity_start_date: [],
        activity_end_date: [],
        activity_description: [],

        // Projects & Skills (Using separate string fields for simplicity)
        projects: '',
        laboratory_experience: '',
        technology_experience: '',
        languages: '',

        // Additional Information
        interests: [],
        certifications: [],

        // References
        references_available: false,
        references: [],
    };

    referrer = new RefeereClass();

    // go back to previous step
    prevStep = () => {
        const { step } = this.state;
        this.setState({ step: step - 1 });
    };

    // proceed to the next step
    nextStep = () => {
        const { step } = this.state;
        this.setState({ step: step + 1 });
    };

    // Handle fields change
    // Handle fields change
    handleChange = (input: string) => (e: { target: { value: unknown; }; }) => {
        this.setState({ [input]: e.target.value });
    };

    render() {
        const { step, ...rest } = this.state;
        const values = { step, ...rest };

        switch (step) {
            case 1:
                return (
                    <Personal_Information
                        nextStep={this.nextStep}
                        handleChange={this.handleChange}
                        values={values}
                    />
                );
            case 2:
                return (
                    <Academic_Information
                        nextStep={this.nextStep}
                        handleChange={this.handleChange}
                        values={values}
                    />
                );
            case 3:
                return (
                    <ProjectsAndSkills
                        nextStep={this.nextStep}
                        handleChange={this.handleChange}
                        values={values}
                    />
                );
            case 4:
                return (<>
                    <ReactToPrint
                        trigger={() => (
                            <button>
                                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/appwrite/appwrite-original.svg" alt="Fuck you blinds"/>Download
                            </button>
                        )}
                        content={() => this.referrer.resumeRef.current}
                        documentTitle={
                            name +
                            "'s Resume " +
                            new Date()
                                .toLocaleString("en-GB", { timeZoneName: "short" })
                                .replace(/[/,: ]/g, "-")
                                .replace(/T/g, "_")
                                .replace(/\s/g, "_")
                                .replace(/-/g, "_")
                                .substring(0, 19)
                        }
                        pageStyle="@page { margin: 1cm; }"
                    />
                    <Resume ref={this.referrer.resumeRef}
name={this.state.firstName}
                        socialLinks={[this.state.lastName, this.state.lastName, this.state.lastName, this.state.active_phone_number]}
                        arrEducationDisplay={this.state.education_institution_name}
                        arrWorkDisplay={this.state.experience_position_title}
                        arrSkillsDisplay={this.state.languages.split(',')}
                        arrProjectsDisplay={this.state.projects.split(',')}
                    />
                </>
                )
        }
    }
}

export default questionsForCV;