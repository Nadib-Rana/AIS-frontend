import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useDashboardForm from "./useDashboardForm";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";


function ModalForm() {
    const { form, onSubmit } = useDashboardForm();


    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="w-full"
            >

                {/* title */}
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className=" font-medium text-base leading-[24px]    " >Title</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="e.g., The Future of Education"
                                    className="rounded-md py-3! px-2.5 border-border outline-0     "
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] mt-5   ">

                    {/* topic */}
                    <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className=" font-medium text-base leading-[24px]    " >Topic</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="e.g., The Future of Education"
                                        className="rounded-md py-3! px-2.5 border-border outline-0     "
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* select class */}
                    <FormField
                        control={form.control}
                        name="selectClass"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className=" font-medium text-base leading-[24px]    " >Select class</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="e.g., The Future of Education"
                                        className="rounded-md py-3! px-2.5 border-border outline-0     "
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>


                {/* attach resources */}
                <div className="mt-5">
                    <FormField

                        control={form.control}
                        name="resource"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className=" font-medium text-base leading-[24px]     " >Attach Resource</FormLabel>
                                <FormControl className="        "  >
                                    <div className="border h-[146px] relative     ">
                                        <Input
                                            type="file"
                                            placeholder="e.g., The Future of Education"
                                            className="  opacity-0  w-full h-full absolute cursor-pointer top-0 left-0    "
                                            {...field}
                                        />

                                        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center   ">
                                            <Upload className=" mx-auto inline-block    " />
                                            <p className=" text-[14px] leading-[20px] text-foreground/35    ">Drag and drop files here, or click to browse</p>

                                            <Button className=" text-[14px] leading-[20px] border  mt-2 bg-transparent text-foreground    "> Choose Files</Button>
                                        </div>


                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>


                <div className="mt-[30px] mb-3 ">
                    <h3 className=" font-medium text-base leading-[24px]   ">Publication Status</h3>
                </div>


                {/* status group */}
                <RadioGroup defaultValue="option-one">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-one" id="option-one" />
                        <Label htmlFor="option-one" className=" text-[14px] leading-[20px]     "  >Publish Now</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-two" id="option-two" />
                        <Label htmlFor="option-two" className=" text-[14px] leading-[20px]     "  >Save as Draft</Label> 
                    </div>
                </RadioGroup>


                {/* button */}
                <div className="flex justify-end mt-8 gap-[30px]   ">
                    <Button type="button" className=" px-6 py-3 rounded-md bg-muted-foreground/40 hover:bg-muted-foreground/40  text-forground cursor-pointer    "  >Cancel</Button>
                    <Button type="submit" className=" px-6 py-3 rounded-md  text-forground   cursor-pointer   "  >Save Draft</Button>
                </div>



            </form>
        </Form>
    );
}

export default ModalForm;