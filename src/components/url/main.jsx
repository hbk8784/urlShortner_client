import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/Form";
import { toast } from "sonner";
import { LuLink } from "react-icons/lu";
import { BsCopy } from "react-icons/bs";
import { useRef, useState } from "react";
import axios from "axios";
import { BsCheck2 } from "react-icons/bs";

const endpoint = import.meta.env.VITE_SERVER_URL;

export default function Main() {
  const [shortUrl, setShortUrl] = useState("");
  const [longUrl, setLongUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCoppied] = useState(false);

  const urlRef = useRef(null);

  function focusing() {
    if (urlRef.current) {
      urlRef.current.focus();
    }
  }

  function reset() {
    setLongUrl("");
    setShortUrl("");
    methods.setValue("longUrl", "");
    setTimeout(() => focusing(), 0);
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(shortUrl);
    setCoppied(true);
    toast.success("Copied to clipboard");
  }

  const methods = useForm({
    defaultValues: {
      longUrl: "",
    },
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  const onSubmit = async (data) => {
    try {
      setShortUrl(() => {
        setIsLoading(true);
        setLongUrl(data.longUrl);
        return "";
      });
      const response = await axios.post(`${endpoint}/api/v1/url/shorten`, {
        longUrl: data.longUrl,
      });
      setShortUrl(response.data.shortUrl);
    } catch (error) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors) => {
    if (errors.longUrl) {
      toast.error(errors.longUrl.message);
    }
  };

  return (
    <Form {...methods}>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        {/* Long URL Field */}
        <FormField
          control={control}
          name="longUrl"
          rules={{
            required: "URL is Require",
            pattern: {
              value:
                /^(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}([\/\w .-]*)*\/?$/,
              message: "Please enter a valid URL",
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-label">Enter your long URL</FormLabel>
              <FormControl>
                <input
                  {...field}
                  type="text"
                  placeholder="https://example.com/very/long/url/path"
                  className="w-full px-3 py-1 border border-muted rounded-md focus:outline-none focus:ring-1 focus:ring-muted text-bright"
                  ref={urlRef}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* SUBMIT BUTTON */}

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? (
            <div className="flex gap-2">
              <div className="animate-spin h-5 w-5 rounded-full border-2 border-white border-t-transparent "></div>
              <p className="">Shortening...</p>
            </div>
          ) : (
            <>
              <LuLink /> <span>Shorten URL</span>
            </>
          )}
        </button>

        {/* Show after the link is shortened */}
        {shortUrl && (
          <>
            <div className="flex  gap-2 items-end">
              <div className="w-full">
                <FormField
                  control={control}
                  name="shortUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-label">
                        Your shortened URL
                      </FormLabel>
                      <FormControl>
                        <input
                          {...field}
                          type="text"
                          value={shortUrl}
                          readOnly={true}
                          className="w-full px-3 py-1 border border-ring-green-500/50 rounded-md focus:outline-none focus:ring-1 text-green-500/70"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <button
                type="button"
                className="cursor-pointer w-10 h-9 text-bright p-2 border border-muted2 rounded-md flex items-center justify-center hover:border-green-500/50 hover:text-green-500"
                onClick={() => copyToClipboard()}
                disabled={copied}
              >
                {copied ? <BsCheck2 size={16} /> : <BsCopy size={16} />}
              </button>
            </div>
            <div className="flex justify-between mt-6 mb-6">
              <h3 className="text-muted2 text-sm">{`Original: ${longUrl.length} characters`}</h3>
              <h3 className="text-muted2 text-sm">{`Shortened: ${shortUrl.length} characters`}</h3>
            </div>

            <div
              className="text-muted2 text-sm font-bold text-center cursor-pointer"
              onClick={() => reset()}
            >
              Shortern another URL
            </div>
          </>
        )}
      </form>
    </Form>
  );
}
