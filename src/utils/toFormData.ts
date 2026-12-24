/**
 * Arrays follow Laravel's form-data naming: `phases[]` for plain values,
 * `boundary_polygon[0][lat]` for lists of objects.
 */
export const toFormData = (body: object) => {
  const formData = new FormData();
  const append = (key: string, value: unknown) => {
    if (value instanceof Blob) formData.append(key, value);
    else if (value !== undefined && value !== null) formData.append(key, String(value));
  };

  Object.entries(body).forEach(([key, value]) => {
    if (!Array.isArray(value)) {
      append(key, value);
      return;
    }
    value.forEach((item, index) => {
      if (item !== null && typeof item === "object") {
        Object.entries(item).forEach(([field, fieldValue]) => append(`${key}[${index}][${field}]`, fieldValue));
      } else {
        append(`${key}[]`, item);
      }
    });
  });
  return formData;
};
