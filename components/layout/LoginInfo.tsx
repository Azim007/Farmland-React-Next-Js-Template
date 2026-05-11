"use client";
import CustomSelect from "@/components/elements/CustomSelect";
export default function LoginInfo(){

    const options = [
        { value: "0", label: "Account" },
        { value: "1", label: "sign In" },
        { value: "2", label: "Create account" },
    ];

    const handleSelectChange = (value: string) => {
        console.log("Selected value:", value);
    };

    return(
        <>
        <div className="select-box clearfix">
            <CustomSelect
                options={options}
                placeholder="Account"
                onChange={handleSelectChange}
            />
        </div>
        </>
    )
}