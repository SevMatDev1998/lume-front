"use client";

import { FormEvent, useState } from "react";
import { useMessages, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import toast from "react-hot-toast";
import RouteEnum from "@/enums/route.enum";
import { Button, ButtonLink, Field, Modal, Select, Textarea } from "@/components/ui";
import { useCreateInquiryMutation } from "@/services/inquiry/inquiry.service";
import useAuth from "@/hooks/useAuth";
import useApiErrorMessage from "@/hooks/useApiErrorMessage";
import { optionLabel } from "@/utils/catalog";
import { loginRoute } from "@/utils/redirect";

type OrderButtonProps = {
  productName: string;
  productSlug?: string;
  selection?: string;
  selectionLabel?: string;
  options?: { label: string; values: readonly string[] };
};

const GuestPrompt = () => {
  const t = useTranslations("order");
  const tCommon = useTranslations("common");
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted">
        {t("guest")}
      </p>
      <ButtonLink href={loginRoute(pathname)} block>
        {tCommon("logIn")}
      </ButtonLink>
      <ButtonLink href={RouteEnum.REGISTER} variant="outline" block>
        {tCommon("signUp")}
      </ButtonLink>
    </div>
  );
};

const OrderForm = ({
  productName,
  productSlug,
  selection,
  selectionLabel = selection,
  options,
  onDone,
}: OrderButtonProps & { onDone: () => void }) => {
  const t = useTranslations("order");
  const tCommon = useTranslations("common");
  const { options: optionMessages } = useMessages();
  const getApiErrorMessage = useApiErrorMessage();
  const { user } = useAuth();
  const [createInquiry, { isLoading, isSuccess }] = useCreateInquiryMutation();
  const [option, setOption] = useState(options?.values[0] ?? "");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const comment = new FormData(event.currentTarget).get("comment")?.toString().trim();
    try {
      await createInquiry({
        productSlug,
        selection: [option, selection].filter(Boolean).join(" · ") || undefined,
        comment: comment || undefined,
      }).unwrap();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col gap-4 text-center">
        <p className="text-lg font-semibold">{t("sent")}</p>
        <p className="text-sm text-muted">
          {user?.phone ? t("sentPhone", { phone: user.phone }) : t("sentText")}
        </p>
        <ButtonLink href={RouteEnum.ACCOUNT} variant="outline" block onClick={onDone}>
          {tCommon("myOrders")}
        </ButtonLink>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <div className="rounded-lg bg-soft p-3 text-sm">
        <p className="font-semibold">{productName}</p>
        {selectionLabel && <p className="text-muted">{selectionLabel}</p>}
      </div>
      {options && (
        <Field label={options.label}>
          <Select value={option} onChange={(event) => setOption(event.target.value)}>
            {options.values.map((value) => (
              <option key={value} value={value}>
                {optionLabel(optionMessages, value)}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <Field label={tCommon("comment")}>
        <Textarea name="comment" maxLength={1000} placeholder={t("commentPlaceholder")} />
      </Field>
      <Button type="submit" block disabled={isLoading}>
        {isLoading ? t("sending") : t("send")}
      </Button>
      <p className="text-center text-xs text-muted">{t("note")}</p>
    </form>
  );
};

export const OrderButton = (props: OrderButtonProps) => {
  const t = useTranslations("order");
  const [open, setOpen] = useState(false);
  const { status } = useAuth();
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)} className="w-full sm:w-auto">
        {t("order")}
      </Button>
      <Modal open={open} onClose={close} title={t("title")}>
        {open && (status === "user" ? <OrderForm {...props} onDone={close} /> : <GuestPrompt />)}
      </Modal>
    </>
  );
};
