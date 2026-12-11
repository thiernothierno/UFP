const now = new Date();
const year = now.getFullYear();

const month = now.toLocaleString("fr-FR", { month: "long" });
const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1);

const en = {

    // Title
    header : {
        title: "UNION FOR PROGRESS"
    },

    // Navigation bar
    navigation: {
    home: "Home",
    about: "About",
    event: "Events",
    events: {
        past: "Past",
        upcoming: "Upcoming"
    },
    contact: "Contact",
    donate: "Donate",
    search: {
        placeholder: "Ask us anything about UFP"
    },
    mode: {
        dark_mode: "Dark mode",
        light_mode: "Light mode"
    }
},

// Home Page

home_page: {
    title: "Building a stronger brotherhood, together.",
    description: "Explore events open to members and visitors, learn about Union for Progress, and find member resources and support. Explore events open to members and visitors, learn about Union for Progress, and find member resources and support.",
    member_login: "Member Login",
    join_us: "Join Us",
    footer: `©${year} UFP. All rights reserved`
}, 

// Login Page

login_page: {
    login: "Login",
    reset_password: "Reset Password",
    email_placeholder: "Enter your email",
    password_placeholder: "Enter your password"

},

// Password RESETTING PAGE
password_reset : {
    reset_link: "Submit",
    email_placeholder: "Enter your email",
    set_message: "If an account exists for that email, a password reset link has been sent.",

},

// About Page
about_page : {
the_story: "The Story",
the_story_content: ``,
who_we_are: "Who We Are",
whoe_we_are_content: ``,
what_we_do: "What We Do",
what_we_do_content: ``,
our_mission: "Our Mission",
our_mission_content: ``
},

// Event Page
past_event : {
title: "Explore Events, Gatherings, Conversations, And Moments That Have Brought Our Community Together.",
year_selection: "Select a year to see events"
},

upcoming_event : {
    title: ``
},

// Contact Page

contact_page: {
    title: "Contact Us",
    description: "Feel free to use the form or send us an email",
    other_way_to_contact: "Other Way To Contact Us",
    first_name: "First Name",
    first_name_placeholder: "Enter your first name",
    last_name: "Last Name",
    last_name_placeholder: "Enter your last name",
    email : "Email",
    email_placeholder: "Enter your email address",
    phone: "Phone",
    phone_placeholder: "Enter your phone number",
    message: "Message",
    message_placeholder: "Enter your message",
    submit: "Submit"

},


// Donate Page

donate : {
    title: "Support Our Community",
    option_1: "OPTION 1",
    option_2: "OPTION 2", 
    zelle_title: "Donate with Zelle",
    zelle_description: "Send your contribution to: ",
    qr_code_title: "Scan to Donate",
    qr_code_placeholder: "QR code will be added here",
    qr_code_description: "Scan the QR code with your phone to make a donation",
    thank_you_note: "Thank you for your generosity and for supporting our community."

},

// Active member and board

active_member :{
member_menu : "MEMBER MENU",
menu : {
    payment: "Payments",
    rules: "Rules",
    meeting_and_assistance: "Meetings & Assistance", 
    meeting_summary: "Meeting Summary",
    withdrawal: "Withdrawal",
   membership: "Membership",
    account: "Account"

},
hide_menu : "Hide member menu",
show_menu: "Show member menu",
member_home: "Member Home",
sidebar: {
   navigation_label: "Member navigation",
   profile_label: "Member profile",
   membership_agreement: "Agreement"
}

},



member_payments : {
    title: "Member Records",
    select_year: "Select Year: ",
    payment : "Payments",
    infraction: "Infractions",
    summary: "Summary",
    search : {
            placeholder: "Search by ID or First Name"
        },
    id : "ID",
    first_name: "First Name",
    last_name: "Last Name",

    all_payments: {
        monthly_payment : "Monthly Payment",
        title: "Monthly Payment Tracking",
        
        months_and_total : {
            jan : "Jan",
            fev : "Fev",
            mar : "Mar",
            apr : "Apr",
            may : "May",
            jun: "Jun",
            jul: "Jul",
            aug: "Aug",
            sep: "Sep",
            oct: "Oct",
            nov: "Nov",
            dec: "Dec",
            y_fee: "Yearly Fee",
            total: "Total",
            grand_total: "Grand Total",
            no_member_found: "No members found",    
        }




    },

    all_infractions: {
        infraction: "Infraction",
        title: "Monthly Infraction Tracking",
        infraction_detail : {
                messenger : "MSG",
                late: "Late",
                absence: "Absence" 
            },
            
            total: "Total",
            grand_total: "Grand Total"
        },
    

      all_summary : {
        summary: "Summary",
        title: "Annual Member Summary",
        total_missing_payment: "Missing Payment",
        total_paid: "Total Paid",
        total_infraction: "Total Infraction",
        unpaid_annuel_fee : "Unpaid Annual Fee",
        total_own : "Total Own"

    },



},

// Member rules and regulation

all_rules : {
    topic_1 : "Rules and Regulation",
    topic_2 : "Ruling Schedule",

    rules_and_regulation : {
        title: "Rules & Regulations",
        description: "Select a category to view its rules.",
        title_social : "Social Rules",
        title_regulations: "Regulations",
        back_to_rule: "Back to Rules",
        add_rule: "Add Rule",
        no_social_rule_added_yet : "No social rules have been added yet",
        no_regulation_rule_added_yet : "No social rules have been added yet",
        create_rule : {  
                add_new_rule: "Add New Rule",
                rule_title: "Rule Title",
                rule_placeholder : "Enter rule title",
                description: "Description",
                description_placeholder: "Describe the rule",
                date: "Date Adopted",
                adding_rule: "Add Rule",
                cancelling_rule: "Cancel",
                edit: "Edit",
                delete: "Delete"

            },  
        

    },
    ruling_schedule: {
        title: "Member Groups",
        group: "Group",
        description: "is currently selected for active duty."
    },
},

// Meetings
info : {
    meeting: "Meetings",
    agenda: "Agenda",
    assistance: "Assistance",
    meeting_summary: "Summary"

},
meetings : { 
    title : "Board Meeting Details",
    select_year: "Select Year ",
    month: {
        jan: "January",
        fev: "February",
        mar: "March",
        apr: "April",
        may: "May", 
        jun: "June",
        jul: "July",
        aug: "August",
        sep: "September",
        oct: "October",
        nov: "November",
        dec: "December"
    },

    create_meeting :{
        title: "Meeting",
        description: "No meeting details have been posted for this month.",
        add_meeting: "+ Add Meeting Details",
        meeting_detail : {
            title: "Add Meeting Details",
            date: "Meeting Date",
            time: "Start Time",
            location: "Location",
            topics: "Meeting Details",
            detail: "Meeting detail",
            add_topic: "+ Add Bullet Point",
            save: "Save Meeting",
            cancel: "Cancel",
            edit: "Edit",
            delete: "Delete",
            update: "Update Meeting",
            
        }
    },
    status: {
        loading: "Loading meetings...",
        deleting: "Deleting...",
        load_error_prefix: "Could not load meetings:",
        save_error_prefix: "Could not save meeting:",
        delete_error_prefix: "Could not delete meeting:",
        unexpected_load_error: "An unexpected error occurred while loading meetings.",
        unexpected_save_error: "An unexpected error occurred while saving the meeting.",
        unexpected_delete_error: "An unexpected error occurred while deleting the meeting.",
        confirm_delete: "Are you sure you want to delete this meeting?"
    }



},

// Agenda

agenda: {
    title: "Any topic you want to share?",
    post_agenda: "Share Your Topic",
    create_agenda : {
        title: "Create agenda post",
        agenda_proposol: "Agenda Title",
        agenda_proposol_placeholder: "Enter agenda title",
        description: "Description",
        description_placeholder: "Describe the agenda needed",
        submit: "Submit ",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete"
    },
    agenda_suggestion: "Agenda Suggestion",
    no_agenda_posted: "No suggestion shared.",

    edit_agenda: {
        topic: "Edit Agenda Post",
        title: "Agenda Title",
        description: "Description",
        save: "Save Changes",
        cancel: "Cancel"


    }

},

// Assistance 
assistance : {
    title: "Member Assistance",
    description: "View and post assistance requests",
    assistance_post : "Post Your Inquiry",
    create_post: {
        topic: "Create Assistance Post",
        title: "Assistance Title",
        assistance_title_placeholder: "Enter assistance title",
        description: "Description",
        assistance_description_placeholder: "Describe the assistance needed",
        submit: "Submit",
        cancel: "Cancel",
        edit: "Edit",
        delete: "Delete"

    },

    assistance_request: "Assistance Requests",
    no_assistance_posted : "No assistance requests have been posted yet.",
    edit_assistance: {
        topic: "Edit Assistance Post",
        title: "Assistance Title",
        description: "Description",
        save: "Save Changes",
        cancel: "Cancel"


    }
},

// Meeting Summary

meeting_summary: {
    title : "Meeting Summary",
    select_year: "Select Year",
    month: {
        jan: "January",
        fev: "February",
        mar: "March",
        apr: "April",
        may: "May", 
        jun: "June",
        jul: "July",
        aug: "August",
        sep: "September",
        oct: "October",
        nov: "November",
        dec: "December"
    },

    create_summary :{
        title: "Meeting Summary of",
        description: "No summary has been posted for this month.",
        add_meeting: "+ Add Summary",
        summary_detail : {
            title: "Add Meeting Summary",
            description: "Summary Details",
            add_topic: "+ Add Bullet Point",
            save: "Save Summary",
            cancel: "Cancel",
            edit: "Edit"
        }
    },

    edit_summary: {
        title: "Edit Meeting Summary",
        description: "Summary Details",
        remove: "Remove",
        add_topic: "+ Add Bullet Point",
        update: "Update Summary",
        cancel: "Cancel"


    },
    status: {
        loading: "Loading meeting summaries...",
        load_error_prefix: "Could not load meeting summaries:",
        save_error_prefix: "Could not save meeting summary:",
        unexpected_load_error: "An unexpected error occurred while loading meeting summaries.",
        unexpected_save_error: "An unexpected error occurred while saving the meeting summary."
    }
},

// Withdrawal

withdrawal : {
    title: "Withdrawals",
    description: "Add a withdrawal or review the submitted records below",
    date: "Date",
    receiver: "Receiver",
    reason: "Reason",
    amount: "Amount",
    add_withdrawal: "Add withdrawal",

    submitted_withdrawal: {
        title: "Submitted withdrawals",
        year: "Year",
        all_years: "All years",
        placeholder: "All years",
        total_withdrawal: "Withdrawals",
        total_amount: "TOTAL AMOUNT",
        no_withdrawal_submitted: "No withdrawals submitted",
        use_above_form_to_add_withdrawal : "Use the form above to add the first withdrawal.",
        displaying_withdrawal : "Withdrawals will appear here when the board posts them",
        no_withdrawals_found: "No withdrawals found",
        no_withdrawals_found_description: "Choose another year or add a new withdrawal.",
        actions: "Actions",
        edit_withdrawal: "Edit withdrawal",
        delete_withdrawal: "Delete withdrawal",
        delete_confirmation: "Delete the withdrawal for {receiver}?",
        edit: "Edit",
        delete: "Delete",
        save_changes: "Save changes",
        cancel: "Cancel"
        },
        validation: {
            date: "Choose a date.",
            receiver: "Enter a receiver.",
            reason: "Enter a reason.",
            amount: "Enter an amount.",
            amount_must_be_positive: "Amount must be greater than $0."
        },
        status: {
            loading: "Loading withdrawals...",
            saving: "Saving...",
            deleting: "Deleting...",
            load_error_prefix: "Could not load withdrawals:",
            save_error_prefix: "Could not save withdrawal:",
            delete_error_prefix: "Could not delete withdrawal:",
            unexpected_load_error: "An unexpected error occurred while loading withdrawals.",
            unexpected_save_error: "An unexpected error occurred while saving the withdrawal.",
            unexpected_update_error: "An unexpected error occurred while updating the withdrawal.",
            unexpected_delete_error: "An unexpected error occurred while deleting the withdrawal."
        },
        accessibility: {
            totals: "Withdrawal totals",
            records: "Withdrawals",
            edit_for: "Edit withdrawal for {receiver}",
            delete_for: "Delete withdrawal for {receiver}"
        }
},

// Account

account : {
    name: "Name",
    email: "Email",
    member_number: "Member number",
    not_provided: "Not provided",
    sign_out: "Sign out",
    signing_out: "Signing out...",
    sign_out_error_prefix: "Unable to sign out:",
    sign_out_error_unexpected: "An unexpected error occurred while signing out."
}

    
};

export default en;