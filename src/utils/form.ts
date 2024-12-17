export const handleFormSubmission = async (
  form: HTMLFormElement,
  onSuccess: () => void,
  onError: (error: Error) => void
) => {
  try {
    const formData = new FormData(form);
    await fetch(form.action, {
      method: 'POST',
      mode: 'no-cors',
      body: formData,
    });
    onSuccess();
  } catch (error) {
    onError(error as Error);
  }
};